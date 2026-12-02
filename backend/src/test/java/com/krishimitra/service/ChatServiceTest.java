package com.krishimitra.service;

import com.krishimitra.client.GeminiApiClient;
import com.krishimitra.client.GeminiApiClient.GeminiChatOutput;
import com.krishimitra.client.GeminiApiClient.GeminiContentTurn;
import com.krishimitra.dto.chat.ChatHistoryTurnDto;
import com.krishimitra.dto.chat.ChatMessageRequest;
import com.krishimitra.dto.chat.ChatMessageResponse;
import com.krishimitra.dto.chat.DetectionContextDto;
import com.krishimitra.exception.ApiException;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.springframework.http.HttpStatus;

import java.util.ArrayList;
import java.util.Base64;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class ChatServiceTest {

    @Test
    void trimsOversizedHistoryAndGroundsSystemInstructionWithDetectionContext() {
        GeminiApiClient geminiClient = mock(GeminiApiClient.class);
        when(geminiClient.generateChatReply(anyString(), anyList()))
                .thenReturn(new GeminiChatOutput(
                        "Remove heavily spotted lower leaves safely.",
                        List.of("How often should I water?"),
                        "gemini-2.5-flash"
                ));

        ChatService chatService = new ChatService(geminiClient, 2, 12000, 4_194_304);

        List<ChatHistoryTurnDto> history = new ArrayList<>();
        history.add(new ChatHistoryTurnDto("user", "Old turn 1"));
        history.add(new ChatHistoryTurnDto("assistant", "Old reply 1"));
        history.add(new ChatHistoryTurnDto("user", "Recent turn 2"));
        history.add(new ChatHistoryTurnDto("assistant", "Recent reply 2"));

        DetectionContextDto context = DetectionContextDto.builder()
                .crop("Tomato")
                .predictedDisease("Early Blight")
                .confidence(61.0)
                .isUncertain(true)
                .build();

        ChatMessageRequest request = ChatMessageRequest.builder()
                .message("What should I do today?")
                .language("en")
                .history(history)
                .detectionContext(context)
                .build();

        ChatMessageResponse response = chatService.sendMessage(request);

        ArgumentCaptor<String> systemCaptor = ArgumentCaptor.forClass(String.class);
        @SuppressWarnings("unchecked")
        ArgumentCaptor<List<GeminiContentTurn>> turnsCaptor = ArgumentCaptor.forClass(List.class);
        verify(geminiClient).generateChatReply(systemCaptor.capture(), turnsCaptor.capture());

        String systemPrompt = systemCaptor.getValue();
        assertTrue(systemPrompt.contains("Tomato"));
        assertTrue(systemPrompt.contains("Early Blight"));
        assertTrue(systemPrompt.contains("Uncertain Prediction Flag: true"));

        List<GeminiContentTurn> sentTurns = turnsCaptor.getValue();
        // Max 2 retained history turns + 1 current message = 3 turns
        assertEquals(3, sentTurns.size());
        assertEquals("Recent turn 2", sentTurns.get(0).text());
        assertEquals("model", sentTurns.get(1).role());
        assertEquals("What should I do today?", sentTurns.get(2).text());
        assertEquals("gemini-2.5-flash", response.getModelUsed());
    }

    @Test
    void rejectsImageAttachmentWithoutMimeTypeOrInvalidBase64() {
        GeminiApiClient geminiClient = mock(GeminiApiClient.class);
        ChatService chatService = new ChatService(geminiClient, 16, 12000, 4_194_304);

        ChatMessageRequest missingMime = ChatMessageRequest.builder()
                .message("Check this leaf")
                .imageBase64(Base64.getEncoder().encodeToString("sample".getBytes()))
                .build();

        ApiException ex1 = assertThrows(ApiException.class, () -> chatService.sendMessage(missingMime));
        assertEquals(HttpStatus.BAD_REQUEST, ex1.getStatus());

        ChatMessageRequest invalidBase64 = ChatMessageRequest.builder()
                .message("Check this leaf")
                .imageBase64("not-valid-base64!!!")
                .imageMimeType("image/jpeg")
                .build();

        ApiException ex2 = assertThrows(ApiException.class, () -> chatService.sendMessage(invalidBase64));
        assertEquals(HttpStatus.BAD_REQUEST, ex2.getStatus());
    }
}
