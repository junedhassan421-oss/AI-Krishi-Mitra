package com.krishimitra.dto.chat;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ChatWelcomeRequest {

    @Pattern(regexp = "^(en|hi|or)$", message = "Language must be 'en', 'hi', or 'or'.")
    private String language;

    @NotNull(message = "Detection context is required to start contextual chat.")
    @Valid
    private DetectionContextDto detectionContext;
}
