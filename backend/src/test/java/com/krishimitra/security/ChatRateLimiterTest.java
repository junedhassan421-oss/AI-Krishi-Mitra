package com.krishimitra.security;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class ChatRateLimiterTest {

    @Test
    void allowsRequestsWithinLimitAndBlocksExcessPerIp() {
        ChatRateLimiter limiter = new ChatRateLimiter(3);

        assertTrue(limiter.tryConsume("192.168.1.10").allowed());
        assertTrue(limiter.tryConsume("192.168.1.10").allowed());
        var third = limiter.tryConsume("192.168.1.10");
        assertTrue(third.allowed());
        assertEquals(0, third.remaining());

        var blocked = limiter.tryConsume("192.168.1.10");
        assertFalse(blocked.allowed());
        assertTrue(blocked.retryAfterSeconds() >= 1);

        // Separate client IP has its own bucket
        assertTrue(limiter.tryConsume("192.168.1.11").allowed());
    }
}
