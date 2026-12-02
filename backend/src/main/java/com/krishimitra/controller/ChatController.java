package com.krishimitra.controller;

import com.krishimitra.dto.chat.ChatMessageRequest;
import com.krishimitra.dto.chat.ChatMessageResponse;
import com.krishimitra.dto.chat.ChatWelcomeRequest;
import com.krishimitra.exception.ApiException;
import com.krishimitra.security.ChatRateLimiter;
import com.krishimitra.security.ChatRateLimiter.RateLimitResult;
import com.krishimitra.service.ChatService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/chat")
@RequiredArgsConstructor
public class ChatController {

    private final ChatService chatService;
    private final ChatRateLimiter chatRateLimiter;

    @PostMapping("/message")
    public ResponseEntity<ChatMessageResponse> sendMessage(
            @Valid @RequestBody ChatMessageRequest request,
            HttpServletRequest httpRequest
    ) {
        RateLimitResult rateLimit = enforceRateLimit(httpRequest);
        ChatMessageResponse response = chatService.sendMessage(request);
        return ResponseEntity.ok()
                .header("X-RateLimit-Remaining", String.valueOf(rateLimit.remaining()))
                .body(response);
    }

    @PostMapping("/welcome")
    public ResponseEntity<ChatMessageResponse> welcomeFromDetection(
            @Valid @RequestBody ChatWelcomeRequest request,
            HttpServletRequest httpRequest
    ) {
        RateLimitResult rateLimit = enforceRateLimit(httpRequest);
        ChatMessageResponse response = chatService.createWelcomeMessage(request);
        return ResponseEntity.ok()
                .header("X-RateLimit-Remaining", String.valueOf(rateLimit.remaining()))
                .body(response);
    }

    private RateLimitResult enforceRateLimit(HttpServletRequest request) {
        String clientIp = extractClientIp(request);
        RateLimitResult result = chatRateLimiter.tryConsume(clientIp);
        if (!result.allowed()) {
            throw new ApiException(
                    HttpStatus.TOO_MANY_REQUESTS,
                    "Too many chat requests. Please wait " + result.retryAfterSeconds() + " seconds and try again."
            );
        }
        return result;
    }

    private String extractClientIp(HttpServletRequest request) {
        String forwarded = request.getHeader("X-Forwarded-For");
        if (forwarded != null && !forwarded.isBlank()) {
            return forwarded.split(",")[0].trim();
        }
        return request.getRemoteAddr();
    }
}
