package com.dailydo.backend.post.dto;

import java.util.List;

public record CreatePostInput(
    String content,
    List<String> mediaUrls,
    List<String> links,
    String postDate
) {}
