package com.dailydo.backend.post.dto;
import com.dailydo.backend.post.Post;

public record PostEdge(Post node, String cursor) {}
