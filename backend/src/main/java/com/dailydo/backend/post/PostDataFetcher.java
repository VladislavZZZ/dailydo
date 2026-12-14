package com.dailydo.backend.post;

import com.dailydo.backend.post.dto.CreatePostInput;
import com.dailydo.backend.post.dto.PostConnection;
import com.netflix.graphql.dgs.DgsComponent;
import com.netflix.graphql.dgs.DgsMutation;
import com.netflix.graphql.dgs.DgsQuery;
import com.netflix.graphql.dgs.InputArgument;
import lombok.RequiredArgsConstructor;

@DgsComponent
@RequiredArgsConstructor
public class PostDataFetcher {
    private final PostService postService;

    @DgsQuery
    public PostConnection feed(@InputArgument Integer first, @InputArgument String after) {
        return postService.feed(first, after);
    }

    @DgsMutation
    public Post createPost(@InputArgument CreatePostInput input) {
        return postService.createPost(input);
    }
}