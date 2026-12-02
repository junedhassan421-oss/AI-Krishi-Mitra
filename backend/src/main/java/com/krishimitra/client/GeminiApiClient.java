
package com.krishimitra.client;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import java.util.Base64;
import java.util.List;

@Component
public class GeminiApiClient {

    private final RestClient restClient;
    private final ObjectMapper objectMapper;
    private final String apiKey;
    private final String model;

    public GeminiApiClient(
            RestClient.Builder builder,
            ObjectMapper objectMapper,
            @Value("${app.gemini.api-key:}") String apiKey,
            //@Value("${app.gemini.model:gemini-2.5-flash}") String model,
            @Value("${app.gemini.model:gemini-3.5-flash-lite}") String model,
            @Value("${app.gemini.base-url:https://generativelanguage.googleapis.com/v1beta}") String baseUrl
    ) {
        this.restClient = builder.baseUrl(baseUrl).build();
        this.objectMapper = objectMapper;
        this.apiKey = apiKey;
        this.model = model;
    }

    public record GeminiContentTurn(
            String role,
            String text,
            String imageBase64,
            String imageMimeType
    ) {}

    public record GeminiChatOutput(
            String reply,
            List<String> suggestedQuestions,
            String modelUsed
    ) {}

    public GeminiChatOutput generateChatReply(
            String systemInstruction,
            List<GeminiContentTurn> conversation
    ) {
        if (apiKey == null || apiKey.isBlank()) {
            throw new IllegalStateException(
                    "Gemini API key is not configured."
            );
        }

        try {
            var root = objectMapper.createObjectNode();

            var system = root.putObject("system_instruction");
            system.putArray("parts")
                    .addObject()
                    .put("text", systemInstruction);

            var contents = root.putArray("contents");

            for (GeminiContentTurn turn : conversation) {
                var content = contents.addObject();

                content.put(
                        "role",
                        "model".equalsIgnoreCase(turn.role())
                                ? "model"
                                : "user"
                );

                var parts = content.putArray("parts");

                if (turn.text() != null && !turn.text().isBlank()) {
                    parts.addObject().put("text", turn.text());
                }

                if (turn.imageBase64() != null
                        && !turn.imageBase64().isBlank()) {

                    byte[] imageBytes = Base64.getDecoder()
                            .decode(turn.imageBase64());

                    var imagePart = parts.addObject()
                            .putObject("inline_data");

                    imagePart.put(
                            "mime_type",
                            turn.imageMimeType()
                    );

                    imagePart.put(
                            "data",
                            Base64.getEncoder()
                                    .encodeToString(imageBytes)
                    );
                }
            }

            var generationConfig = root.putObject("generationConfig");
            generationConfig.put("responseMimeType", "application/json");

            JsonNode response = restClient.post()
                    .uri(
                            "/models/{model}:generateContent?key={key}",
                            model,
                            apiKey
                    )
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(root)
                    .retrieve()
                    .body(JsonNode.class);

            if (response == null) {
                throw new IllegalStateException(
                        "Gemini returned an empty response."
                );
            }

            JsonNode textNode = response.path("candidates")
                    .path(0)
                    .path("content")
                    .path("parts")
                    .path(0)
                    .path("text");

            if (textNode.isMissingNode() || textNode.isNull()) {
                throw new IllegalStateException(
                        "Gemini response did not contain text."
                );
            }

            JsonNode result = objectMapper.readTree(textNode.asText());

            String reply = result.path("reply").asText("");

            if (reply.isBlank()) {
                throw new IllegalStateException(
                        "Gemini returned an empty reply."
                );
            }

            List<String> questions = objectMapper.convertValue(
                    result.path("suggestedQuestions"),
                    objectMapper.getTypeFactory()
                            .constructCollectionType(List.class, String.class)
            );

            return new GeminiChatOutput(
                    reply,
                    questions,
                    model
            );

        } catch (IllegalArgumentException ex) {
            throw new IllegalArgumentException(
                    "Invalid Gemini response or image data.",
                    ex
            );
        } catch (Exception ex) {
            throw new IllegalStateException(
                    "Unable to generate Gemini response.",
                    ex
            );
        }
    }
}
