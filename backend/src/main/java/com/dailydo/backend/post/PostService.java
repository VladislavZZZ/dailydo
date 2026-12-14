package com.dailydo.backend.post;

import com.dailydo.backend.auth.AuthService;
import com.dailydo.backend.common.error.ValidationException;
import com.dailydo.backend.common.pagination.CursorCodec;
import com.dailydo.backend.common.pagination.PageInfo;
import com.dailydo.backend.post.dto.CreatePostInput;
import com.dailydo.backend.post.dto.PostConnection;
import com.dailydo.backend.post.dto.PostEdge;
import com.dailydo.backend.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Limit;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.net.URI;
import java.net.URISyntaxException;
import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PostService {
    private static final int MAX_PAGE_SIZE = 50;
    private static final int MAX_CONTENT_LENGTH = 5000;
    private static final int MAX_ITEMS = 10;

    private final PostRepository postRepository;
    private final UserRepository userRepository;
    private final AuthService authService;

    @Transactional
    public Post createPost(CreatePostInput input) {
        UUID userId = authService.requireCurrentUserId();

        String content = input.content().trim();
        if (content.isEmpty()) {
            throw new ValidationException("CONTENT_EMPTY", "content", "Post content must not be empty");
        }
        if (content.length() > MAX_CONTENT_LENGTH) {
            throw new ValidationException("CONTENT_TOO_LONG", "content",
                    "Post content must be at most " + MAX_CONTENT_LENGTH + " characters");
        }

        Post post = new Post();
        post.setUser(userRepository.getReferenceById(userId));
        post.setContent(content);
        post.setMediaUrls(validateUrls(input.mediaUrls(), "mediaUrls"));
        post.setLinks(validateUrls(input.links(), "links"));
        post.setPostDate(parsePostDate(input.postDate()));

        return postRepository.saveAndFlush(post);
    }

    @Transactional(readOnly = true)
    public PostConnection feed(int first, String after) {
        UUID userId = authService.requireCurrentUserId();
        if (first < 1) {
            throw new ValidationException("INVALID_PAGE_SIZE", "first", "first must be positive");
        }
        int pageSize = Math.min(first, MAX_PAGE_SIZE);
        Limit limit = Limit.of(pageSize + 1);

        List<Post> rows;
        if (after == null) {
            rows = postRepository.findByUserIdOrderByCreatedAtDescIdDesc(userId, limit);
        } else {
            CursorCodec.Cursor cursor = CursorCodec.decode(after);
            rows = postRepository.findPageAfter(userId, cursor.createdAt(), cursor.id(), limit);
        }

        boolean hasNextPage = rows.size() > pageSize;
        List<Post> page = hasNextPage ? rows.subList(0, pageSize) : rows;

        List<PostEdge> edges = page.stream()
                .map(p -> new PostEdge(p, CursorCodec.encode(p.getCreatedAt(), p.getId())))
                .toList();
        String endCursor = edges.isEmpty() ? null : edges.getLast().cursor();

        return new PostConnection(edges, new PageInfo(hasNextPage, endCursor));
    }

    private List<String> validateUrls(List<String> urls, String field) {
        if (urls == null) {
            return new ArrayList<>();
        }
        if (urls.size() > MAX_ITEMS) {
            throw new ValidationException("TOO_MANY_ITEMS", field, "At most " + MAX_ITEMS + " items allowed");
        }
        List<String> result = new ArrayList<>();
        for (String raw : urls) {
            String url = raw.trim();
            if (!isHttpUrl(url)) {
                throw new ValidationException("INVALID_URL", field, "Invalid URL: " + url);
            }
            result.add(url);
        }
        return result;
    }

    private boolean isHttpUrl(String value) {
        try {
            URI uri = new URI(value);
            String scheme = uri.getScheme();
            return ("http".equalsIgnoreCase(scheme) || "https".equalsIgnoreCase(scheme))
                    && uri.getHost() != null;
        } catch (URISyntaxException e) {
            return false;
        }
    }

    private LocalDate parsePostDate(String value) {
        if (value == null || value.isBlank()) {
            return LocalDate.now();
        }
        try {
            return LocalDate.parse(value);
        } catch (DateTimeParseException e) {
            throw new ValidationException("INVALID_DATE", "postDate", "postDate must be in format yyyy-MM-dd");
        }
    }
}