package com.dailydo.backend.auth;

import com.dailydo.backend.auth.dto.AuthPayload;
import com.dailydo.backend.auth.dto.LoginInput;
import com.dailydo.backend.auth.dto.RegisterInput;
import com.dailydo.backend.common.error.ConflictException;
import com.dailydo.backend.common.error.UnauthenticatedException;
import com.dailydo.backend.common.error.ValidationException;
import com.dailydo.backend.user.User;
import com.dailydo.backend.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;
import java.util.UUID;

@Service 
@RequiredArgsConstructor 
public class AuthService {
    private static final int MIN_PASSWORD_LENGTH = 8;

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    @Transactional
    public AuthPayload register(RegisterInput input){
        String email = normalizeEmail(input.email());
        String username = input.username().trim();

        if (input.password().length() < MIN_PASSWORD_LENGTH) {
            throw new ValidationException("PASSWORD_TOO_SHORT", "password",
                    "Password must be at least " + MIN_PASSWORD_LENGTH + " characters long");
        }
        if (userRepository.existsByEmail(email)) {
            throw new ConflictException("EMAIL_TAKEN", "email", "Email is already in use");
        }
        if (userRepository.existsByUsername(username)) {
            throw new ConflictException("USERNAME_TAKEN", "username", "Username is already in use");
        }

        User user = new User();
        user.setEmail(email);
        user.setUsername(username);
        user.setPasswordHash(passwordEncoder.encode(input.password()));
        userRepository.save(user);

        return new AuthPayload(jwtService.generateToken(user.getId()), user);
    }

    @Transactional(readOnly = true)
    public AuthPayload login(LoginInput input) {
        User user = userRepository.findByEmail(normalizeEmail(input.email()))
                .filter(u -> passwordEncoder.matches(input.password(), u.getPasswordHash()))
                .orElseThrow(() -> new UnauthenticatedException("INVALID_CREDENTIALS", "Invalid email or password"));
        return new AuthPayload(jwtService.generateToken(user.getId()), user);
    }

    @Transactional(readOnly = true)
    public Optional<User> currentUser() {
        return currentUserId().flatMap(userRepository::findById);
    }

    public UUID requireCurrentUserId() {
        return currentUserId()
                .orElseThrow(() -> new UnauthenticatedException("UNAUTHENTICATED", "Authentication required"));
    }

    private Optional<UUID> currentUserId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.getPrincipal() instanceof UUID userId) {
            return Optional.of(userId);
        }
        return Optional.empty();
    }

    private String normalizeEmail(String email) {
        return email.trim().toLowerCase();
    }
}
