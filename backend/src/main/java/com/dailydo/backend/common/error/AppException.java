package com.dailydo.backend.common.error;

import org.springframework.graphql.execution.ErrorType;
import lombok.Getter;

@Getter 
public abstract class AppException extends RuntimeException {

    private final ErrorType errorType;
    private final String code;
    private final String field;

    protected AppException(ErrorType errorType, String code, String field, String message) {
        super(message);
        this.errorType = errorType;
        this.code = code;
        this.field = field;
    }
    
}
