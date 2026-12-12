package com.dailydo.backend.auth.dto;

public record LoginInput(
    String email,
    String password
) {}
