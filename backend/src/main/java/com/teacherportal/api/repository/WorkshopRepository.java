package com.teacherportal.api.repository;

import com.teacherportal.api.model.Workshop;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface WorkshopRepository extends JpaRepository<Workshop, Long> {
    List<Workshop> findByUpcomingTrue();
    List<Workshop> findByUpcomingFalse();
}
