package com.dailydo.backend.common.error;

import org.springframework.graphql.execution.ErrorType;

public class ValidationException extends AppException {
    public ValidationException(String code, String field, String message) {
        super(ErrorType.BAD_REQUEST, code, field, message);
    }
}