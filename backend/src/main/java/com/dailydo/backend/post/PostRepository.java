package com.dailydo.backend.post;

import org.springframework.data.domain.Limit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.UUID;

public interface PostRepository extends JpaRepository<Post, UUID> {

    List<Post> findByUserIdOrderByCreatedAtDescIdDesc(UUID userId, Limit limit);

    @Query("""
            select p from Post p
            where p.user.id = :userId
              and (p.createdAt < :createdAt
                   or (p.createdAt = :createdAt and p.id < :id))
            order by p.createdAt desc, p.id desc
            """)
    List<Post> findPageAfter(UUID userId, OffsetDateTime createdAt, UUID id, Limit limit);
}