package com.krishimitra.dto.chat;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ChatHistoryTurnDto {

    @NotBlank(message = "History turn role is required.")
    @Pattern(regexp = "^(?i)(user|assistant|model)$", message = "Role must be user, assistant, or model.")
    private String role;

    @NotBlank(message = "History turn text cannot be blank.")
    @Size(max = 2000, message = "Each history message must not exceed 2000 characters.")
    private String text;
}