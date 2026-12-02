package com.krishimitra.security;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class ChatRateLimiter {

    private static final long WINDOW_MILLIS = 60_000L;

    private final int maxRequestsPerMinute;
    private final ConcurrentHashMap<String, Deque<Long>> requestWindows = new ConcurrentHashMap<>();

    public ChatRateLimiter(
            @Value("${app.chat.rate-limit-per-minute:20}") int maxRequestsPerMinute
    ) {
        this.maxRequestsPerMinute = Math.max(1, maxRequestsPerMinute);
    }

    public RateLimitResult tryConsume(String clientKey) {
        String key = (clientKey == null || clientKey.isBlank()) ? "unknown" : clientKey.trim();
        long now = Instant.now().toEpochMilli();
        long cutoff = now - WINDOW_MILLIS;

        Deque<Long> timestamps = requestWindows.computeIfAbsent(key, k -> new ArrayDeque<>());

        synchronized (timestamps) {
            while (!timestamps.isEmpty() && timestamps.peekFirst() <= cutoff) {
                timestamps.pollFirst();
            }

            if (timestamps.size() >= maxRequestsPerMinute) {
                long oldest = timestamps.peekFirst() != null ? timestamps.peekFirst() : now;
                long retryAfterMillis = Math.max(1_000L, (oldest + WINDOW_MILLIS) - now);
                long retryAfterSeconds = (retryAfterMillis + 999L) / 1_000L;
                return new RateLimitResult(false, 0, retryAfterSeconds);
            }

            timestamps.addLast(now);
            int remaining = Math.max(0, maxRequestsPerMinute - timestamps.size());
            return new RateLimitResult(true, remaining, 0L);
        }
    }

    public record RateLimitResult(boolean allowed, int remaining, long retryAfterSeconds) {
    }
}
