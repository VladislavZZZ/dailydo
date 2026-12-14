package com.dailydo.backend.post.dto;

import com.dailydo.backend.common.pagination.PageInfo;

import java.util.List;

public record PostConnection(List<PostEdge> edges, PageInfo pageInfo) {}