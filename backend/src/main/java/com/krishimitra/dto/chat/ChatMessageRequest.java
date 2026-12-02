package com.krishimitra.dto.chat;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ChatMessageRequest {

    @NotBlank(message = "Message text is required.")
    @Size(max = 2000, message = "Message must not exceed 2000 characters.")
    private String message;

    @Pattern(regexp = "^(en|hi|or)$", message = "Language must be 'en', 'hi', or 'or'.")
    private String language;

    @Valid
    @Size(max = 20, message = "Conversation history cannot exceed 20 turns per request.")
    private List<ChatHistoryTurnDto> history;

    @Valid
    private DetectionContextDto detectionContext;

    @Size(max = 5700000, message = "Attached image payload is too large (max 4 MB).")
    private String imageBase64;

    @Pattern(
        regexp = "^image/(jpeg|jpg|png|webp)$",
        message = "Image MIME type must be image/jpeg, image/png, or image/webp."
    )
    private String imageMimeType;
}