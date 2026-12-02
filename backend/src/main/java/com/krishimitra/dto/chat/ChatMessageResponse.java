package com.krishimitra.dto.chat;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ChatMessageResponse {

    private String reply;
    private List<String> suggestedQuestions;
    private String language;
    private String modelUsed;
    private boolean safetyDisclaimerApplied;
    private String timestamp;
}

