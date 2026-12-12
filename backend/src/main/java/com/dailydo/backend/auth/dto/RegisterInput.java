package com.dailydo.backend.auth.dto;

public record RegisterInput(
        String email,
        String username,
        String password
) {}
