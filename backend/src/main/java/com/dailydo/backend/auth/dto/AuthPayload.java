package com.dailydo.backend.auth.dto;

import com.dailydo.backend.user.User;

public record AuthPayload(
    String token,
    User user
) {}