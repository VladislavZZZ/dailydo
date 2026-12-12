package com.dailydo.backend.common.error;

import graphql.GraphQLError;
import graphql.GraphqlErrorBuilder;
import graphql.schema.DataFetchingEnvironment;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.graphql.execution.DataFetcherExceptionResolverAdapter;
import org.springframework.graphql.execution.ErrorType;
import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.Map;

@Slf4j
@Component
@Order(Ordered.HIGHEST_PRECEDENCE)
public class GraphQLExceptionResolver extends DataFetcherExceptionResolverAdapter {

    @Override
    protected GraphQLError resolveToSingleError(Throwable ex, DataFetchingEnvironment env) {
        if (ex instanceof AppException app) {
            return build(env, app.getErrorType(), app.getCode(), app.getField(), app.getMessage());
        }
        if (ex instanceof DataIntegrityViolationException) {
            // race condition: UNIQUE constraint fired after our exists-check passed
            return build(env, ErrorType.BAD_REQUEST, "CONFLICT", null, "Resource already exists");
        }

        log.error("Unhandled error at {}", env.getExecutionStepInfo().getPath(), ex);
        return build(env, ErrorType.INTERNAL_ERROR, "INTERNAL", null, "Internal server error");
    }

    private GraphQLError build(DataFetchingEnvironment env, ErrorType type,
                               String code, String field, String message) {
        Map<String, Object> extensions = new HashMap<>();
        extensions.put("code", code);
        if (field != null) {
            extensions.put("field", field);
        }
        return GraphqlErrorBuilder.newError(env)
                .errorType(type)
                .message(message)
                .extensions(extensions)
                .build();
    }
}