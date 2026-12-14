package com.dailydo.backend.common.pagination;

import com.dailydo.backend.common.error.ValidationException;

import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.time.format.DateTimeParseException;
import java.util.Base64;
import java.util.UUID;

public final class CursorCodec {

    private static final String SEPARATOR = "|";

    private CursorCodec() {}

    public record Cursor(OffsetDateTime createdAt, UUID id) {}

    public static String encode(OffsetDateTime createdAt, UUID id) {
        String raw = createdAt.toInstant() + SEPARATOR + id;
        return Base64.getUrlEncoder().withoutPadding()
                .encodeToString(raw.getBytes(StandardCharsets.UTF_8));
    }

    public static Cursor decode(String cursor) {
        try {
            String raw = new String(Base64.getUrlDecoder().decode(cursor), StandardCharsets.UTF_8);
            String[] parts = raw.split("\\|", 2);
            if (parts.length != 2) {
                throw invalid();
            }
            OffsetDateTime createdAt = Instant.parse(parts[0]).atOffset(ZoneOffset.UTC);
            return new Cursor(createdAt, UUID.fromString(parts[1]));
        } catch (IllegalArgumentException | DateTimeParseException e) {
            throw invalid();
        }
    }

    private static ValidationException invalid() {
        return new ValidationException("INVALID_CURSOR", "after", "Invalid cursor");
    }
}