package com.teacherportal.api.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "workshops")
public class Workshop {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;
    private String description;
    private LocalDate date;
    private String imageUrl;
    private Boolean upcoming;

    public Workshop() {}

    public Workshop(Long id, String title, String description, LocalDate date, String imageUrl, Boolean upcoming) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.date = date;
        this.imageUrl = imageUrl;
        this.upcoming = upcoming;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public Boolean getIsUpcoming() { return upcoming; }
    public void setIsUpcoming(Boolean upcoming) { this.upcoming = upcoming; }
}
