package com.dailydo.backend.auth;

import com.dailydo.backend.user.User;
import com.netflix.graphql.dgs.DgsComponent;
import com.netflix.graphql.dgs.DgsMutation;
import com.netflix.graphql.dgs.DgsQuery;
import com.netflix.graphql.dgs.InputArgument;
import lombok.RequiredArgsConstructor;
import com.dailydo.backend.auth.dto.AuthPayload;
import com.dailydo.backend.auth.dto.LoginInput;
import com.dailydo.backend.auth.dto.RegisterInput;

@DgsComponent 
@RequiredArgsConstructor 
public class AuthDataFetcher {
    private final AuthService authService;

    @DgsMutation 
    public AuthPayload register(@InputArgument RegisterInput input) {
        return authService.register(input);
    }

    @DgsMutation 
    public AuthPayload login(@InputArgument LoginInput input) {
        return authService.login(input);
    }

    @DgsQuery
    public User me() {
        return authService.currentUser().orElse(null);
    }
}
