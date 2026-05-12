package com.teacherportal.api.model;

import jakarta.persistence.*;

@Entity
@Table(name = "teachers")
public class Teacher {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String school;
    private String subject;
    private Integer yearsExperience;
    private Integer totalCredits;
    private String profilePhoto;

    public Teacher() {}

    public Teacher(Long id, String name, String school, String subject, Integer yearsExperience, Integer totalCredits, String profilePhoto) {
        this.id = id;
        this.name = name;
        this.school = school;
        this.subject = subject;
        this.yearsExperience = yearsExperience;
        this.totalCredits = totalCredits;
        this.profilePhoto = profilePhoto;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getSchool() { return school; }
    public void setSchool(String school) { this.school = school; }
    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }
    public Integer getYearsExperience() { return yearsExperience; }
    public void setYearsExperience(Integer yearsExperience) { this.yearsExperience = yearsExperience; }
    public Integer getTotalCredits() { return totalCredits; }
    public void setTotalCredits(Integer totalCredits) { this.totalCredits = totalCredits; }
    public String getProfilePhoto() { return profilePhoto; }
    public void setProfilePhoto(String profilePhoto) { this.profilePhoto = profilePhoto; }
}
