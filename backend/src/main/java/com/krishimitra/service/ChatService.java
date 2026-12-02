
package com.krishimitra.service;

import com.krishimitra.client.GeminiApiClient;
import com.krishimitra.client.GeminiApiClient.GeminiChatOutput;
import com.krishimitra.client.GeminiApiClient.GeminiContentTurn;
import com.krishimitra.dto.chat.ChatHistoryTurnDto;
import com.krishimitra.dto.chat.ChatMessageRequest;
import com.krishimitra.dto.chat.ChatMessageResponse;
import com.krishimitra.dto.chat.ChatWelcomeRequest;
import com.krishimitra.dto.chat.DetectionContextDto;
import com.krishimitra.exception.ApiException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.ArrayList;
import java.util.Base64;
import java.util.Collections;
import java.util.List;
import java.util.Locale;

@Service
public class ChatService {

    private final GeminiApiClient geminiApiClient;
    private final int maxHistoryTurns;
    private final int maxHistoryChars;
    private final int maxImageBytes;

    public ChatService(
            GeminiApiClient geminiApiClient,
            @Value("${app.chat.max-history-turns:16}") int maxHistoryTurns,
            @Value("${app.chat.max-history-chars:12000}") int maxHistoryChars,
            @Value("${app.chat.max-image-bytes:4194304}") int maxImageBytes
    ) {
        this.geminiApiClient = geminiApiClient;
        this.maxHistoryTurns = Math.max(1, maxHistoryTurns);
        this.maxHistoryChars = Math.max(1000, maxHistoryChars);
        this.maxImageBytes = Math.max(1024, maxImageBytes);
    }

    public ChatMessageResponse sendMessage(ChatMessageRequest request) {

        String lang = normalizeLanguage(request.getLanguage());

        ValidatedImage image = validateOptionalImage(
                request.getImageBase64(),
                request.getImageMimeType()
        );

        DetectionContextDto context = request.getDetectionContext();

        String systemInstruction = buildSystemInstruction(lang, context);

        List<GeminiContentTurn> contents = buildConversationTurns(
                request.getHistory(),
                request.getMessage().trim(),
                image
        );

        GeminiChatOutput output =
                geminiApiClient.generateChatReply(systemInstruction, contents);

        List<String> followUps =
                output.suggestedQuestions() == null
                        || output.suggestedQuestions().isEmpty()
                        ? defaultSuggestedQuestions(lang, context)
                        : output.suggestedQuestions();

        return ChatMessageResponse.builder()
                .reply(output.reply())
                .suggestedQuestions(followUps)
                .language(lang)
                .modelUsed(output.modelUsed())
                .safetyDisclaimerApplied(true)
                .timestamp(Instant.now().toString())
                .build();
    }

    public ChatMessageResponse createWelcomeMessage(ChatWelcomeRequest request) {

        String lang = normalizeLanguage(request.getLanguage());
        DetectionContextDto context = request.getDetectionContext();

        String prompt = switch (lang) {
            case "hi" ->
                    "किसान ने अभी फसल की पत्ती की जांच की है। इस रिपोर्ट का सरल हिंदी में संक्षिप्त सारांश दें, मुख्य लक्षण और सुरक्षित देखभाल के कदम बताएं, और 3 उपयोगी फॉलो-अप प्रश्न सुझाएं।";

            case "or" ->
                    "The farmer just scanned a crop leaf. Summarize the detection report in simple Odia with safe care steps and suggest 3 follow-up questions.";

            default ->
                    "The farmer just completed a crop leaf scan. Summarize the report in simple, practical farmer-friendly English with safe next steps and suggest 3 helpful follow-up questions.";
        };

        String systemInstruction = buildSystemInstruction(lang, context);

        List<GeminiContentTurn> contents = List.of(
                new GeminiContentTurn("user", prompt, null, null)
        );

        GeminiChatOutput output =
                geminiApiClient.generateChatReply(systemInstruction, contents);

        List<String> followUps =
                output.suggestedQuestions() == null
                        || output.suggestedQuestions().isEmpty()
                        ? defaultSuggestedQuestions(lang, context)
                        : output.suggestedQuestions();

        return ChatMessageResponse.builder()
                .reply(output.reply())
                .suggestedQuestions(followUps)
                .language(lang)
                .modelUsed(output.modelUsed())
                .safetyDisclaimerApplied(true)
                .timestamp(Instant.now().toString())
                .build();
    }

    private List<GeminiContentTurn> buildConversationTurns(
            List<ChatHistoryTurnDto> rawHistory,
            String currentUserMessage,
            ValidatedImage image
    ) {

        List<GeminiContentTurn> contents = new ArrayList<>();

        if (rawHistory != null && !rawHistory.isEmpty()) {

            int totalChars = 0;

            List<ChatHistoryTurnDto> selected = new ArrayList<>();

            for (int i = rawHistory.size() - 1; i >= 0; i--) {

                if (selected.size() >= maxHistoryTurns) {
                    break;
                }

                ChatHistoryTurnDto turn = rawHistory.get(i);

                if (turn == null
                        || turn.getText() == null
                        || turn.getText().isBlank()) {
                    continue;
                }

                String text = turn.getText().trim();

                if (totalChars + text.length() > maxHistoryChars) {
                    break;
                }

                totalChars += text.length();
                selected.add(turn);
            }

            Collections.reverse(selected);

            for (ChatHistoryTurnDto turn : selected) {

                String role = "user".equalsIgnoreCase(turn.getRole())
                        ? "user"
                        : "model";

                contents.add(
                        new GeminiContentTurn(
                                role,
                                turn.getText().trim(),
                                null,
                                null
                        )
                );
            }
        }

        contents.add(
                new GeminiContentTurn(
                        "user",
                        currentUserMessage,
                        image.base64(),
                        image.mimeType()
                )
        );

        return contents;
    }

    private ValidatedImage validateOptionalImage(
            String rawBase64,
            String mimeType
    ) {

        if (rawBase64 == null || rawBase64.isBlank()) {
            return new ValidatedImage(null, null);
        }

        if (mimeType == null || mimeType.isBlank()) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Image MIME type is required."
            );
        }

        String normalizedMime = mimeType.trim().toLowerCase(Locale.ROOT);

        if (!List.of(
                "image/jpeg",
                "image/jpg",
                "image/png",
                "image/webp"
        ).contains(normalizedMime)) {

            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Only JPEG, PNG and WEBP images are supported."
            );
        }

        String cleanedBase64 = rawBase64.trim();

        int commaIndex = cleanedBase64.indexOf(',');

        if (cleanedBase64.startsWith("data:") && commaIndex > 0) {
            cleanedBase64 = cleanedBase64.substring(commaIndex + 1).trim();
        }

        byte[] decoded;

        try {
            decoded = Base64.getDecoder().decode(cleanedBase64);
        } catch (IllegalArgumentException ex) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Attached image is not valid Base64 data."
            );
        }

        if (decoded.length == 0) {
            throw new ApiException(
                    HttpStatus.BAD_REQUEST,
                    "Attached image is empty."
            );
        }

        if (decoded.length > maxImageBytes) {
            throw new ApiException(
                    HttpStatus.PAYLOAD_TOO_LARGE,
                    "Attached image exceeds maximum allowed size of "
                            + (maxImageBytes / (1024 * 1024)) + " MB."
            );
        }

        if ("image/jpg".equals(normalizedMime)) {
            normalizedMime = "image/jpeg";
        }

        return new ValidatedImage(cleanedBase64, normalizedMime);
    }

    private String buildSystemInstruction(
            String lang,
            DetectionContextDto context
    ) {

        String languageName = switch (lang) {
            case "hi" -> "Hindi (Devanagari script, simple everyday farming words)";
            case "or" -> "Odia (simple everyday farming words)";
            default -> "English (clear, simple, farmer-friendly wording)";
        };

        StringBuilder sb = new StringBuilder();

        sb.append("You are AI Krishi Mitra, a safe, practical agricultural assistant helping Indian farmers.\n");

        sb.append("Response Language: ")
                .append(languageName)
                .append(".\n");

        sb.append("Mandatory Safety Rules:\n");

        sb.append("1. Never invent or guess disease confidence scores.\n");

        sb.append("2. If the detection report is uncertain, clearly explain that the scan is not a confirmed diagnosis. Recommend taking a clear close-up photo in daylight and consulting a local Krishi Vigyan Kendra (KVK) or agricultural officer.\n");

        sb.append("3. Never prescribe unverified pesticide names or arbitrary chemical dosages. Recommend safe preventive practices and consultation with a qualified agricultural expert before chemical treatment.\n");

        sb.append("4. Keep answers concise, structured with short bullet points, and easy to read on a mobile phone.\n");

        sb.append("5. Return JSON matching the schema with reply and suggestedQuestions. Provide 3 useful questions in ")
                .append(languageName)
                .append(".\n");

        if (context != null) {

            sb.append("\nActive Crop Leaf Detection Report Context:\n");

            if (context.getCrop() != null && !context.getCrop().isBlank()) {
                sb.append("- Crop: ")
                        .append(context.getCrop())
                        .append("\n");
            }

            if (context.getPredictedDisease() != null
                    && !context.getPredictedDisease().isBlank()) {

                sb.append("- Model Prediction: ")
                        .append(context.getPredictedDisease())
                        .append("\n");
            }

            if (context.getPredictedClassCode() != null
                    && !context.getPredictedClassCode().isBlank()) {

                sb.append("- Class Code: ")
                        .append(context.getPredictedClassCode())
                        .append("\n");
            }

            if (context.getConfidence() != null) {

                // FastAPI already sends confidence as 0–100.
                // Do not multiply by 100 again.
                sb.append(String.format(
                        Locale.ROOT,
                        "- Model Confidence: %.1f%%%n",
                        context.getConfidence()
                ));
            }

            if (context.getIsHealthy() != null) {
                sb.append("- Healthy Leaf Flag: ")
                        .append(context.getIsHealthy())
                        .append("\n");
            }

            if (context.getIsUncertain() != null) {
                sb.append("- Uncertain Prediction Flag: ")
                        .append(context.getIsUncertain())
                        .append("\n");
            }

            if (context.getUncertaintyReason() != null
                    && !context.getUncertaintyReason().isBlank()) {

                sb.append("- Uncertainty Note: ")
                        .append(context.getUncertaintyReason())
                        .append("\n");
            }

            if (context.getDetectedAt() != null
                    && !context.getDetectedAt().isBlank()) {

                sb.append("- Scanned At: ")
                        .append(context.getDetectedAt())
                        .append("\n");
            }

        } else {

            sb.append("\nNo specific crop leaf scan is attached yet. Answer general farming questions safely and invite the farmer to scan a leaf or attach a saved crop report for disease-specific guidance.\n");
        }

        return sb.toString();
    }

    private String normalizeLanguage(String lang) {

        if (lang == null || lang.isBlank()) {
            return "en";
        }

        String normalized = lang.trim().toLowerCase(Locale.ROOT);

        return switch (normalized) {
            case "hi", "or" -> normalized;
            default -> "en";
        };
    }

    private List<String> defaultSuggestedQuestions(
            String lang,
            DetectionContextDto context
    ) {

        boolean uncertain = context != null
                && Boolean.TRUE.equals(context.getIsUncertain());

        if ("hi".equals(lang)) {

            if (uncertain) {
                return List.of(
                        "साफ पत्ती की फोटो कैसे लें?",
                        "फसल को फैलने से कैसे बचाएं?",
                        "नजदीकी कृषि विज्ञान केंद्र से कब संपर्क करें?"
                );
            }

            return List.of(
                    "इस रोग को फैलने से कैसे रोकें?",
                    "सिंचाई और खाद की क्या सावधानी रखें?",
                    "क्या विशेषज्ञ से जांच करानी चाहिए?"
            );
        }

        if ("or".equals(lang)) {
            return List.of(
                    "How can I take a clearer crop leaf photo?",
                    "What preventive steps should I follow?",
                    "When should I contact a local agricultural expert?"
            );
        }

        if (uncertain) {
            return List.of(
                    "How should I take a clearer leaf photo?",
                    "What immediate preventive steps are safe right now?",
                    "When should I visit a Krishi Vigyan Kendra (KVK)?"
            );
        }

        return List.of(
                "How can I prevent this from spreading to nearby plants?",
                "What safe watering and field hygiene steps should I follow?",
                "When should I consult an agricultural officer?"
        );
    }

    private record ValidatedImage(
            String base64,
            String mimeType
    ) {
    }
}
