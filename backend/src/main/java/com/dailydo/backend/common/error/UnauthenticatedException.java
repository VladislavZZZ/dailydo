package com.dailydo.backend.common.error;

import org.springframework.graphql.execution.ErrorType;

public class UnauthenticatedException extends AppException {
    public UnauthenticatedException(String code, String message) {
        super(ErrorType.UNAUTHORIZED, code, null, message);
    }
}