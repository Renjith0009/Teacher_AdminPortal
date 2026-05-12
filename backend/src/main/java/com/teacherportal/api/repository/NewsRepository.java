package com.teacherportal.api.repository;

import com.teacherportal.api.model.News;
import org.springframework.data.jpa.repository.JpaRepository;

public interface NewsRepository extends JpaRepository<News, Long> {
}
