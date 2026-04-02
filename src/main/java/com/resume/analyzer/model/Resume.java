package com.resume.analyzer.model;

import jakarta.persistence.*;

@Entity
@Table(name = "resumes")
public class Resume {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String fileName;
    private String skills;
    private int score;
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;
   

    public Resume() {
    }

    public Resume(String fileName, String skills, int score) {
        this.fileName = fileName;
        this.skills = skills;
        this.score = score;
    }

    public Long getId() {
        return id;
    }

    public String getFileName() {
        return fileName;
    }

    public void setFileName(String fileName) {
        this.fileName = fileName;
    }

    public String getSkills() {
        return skills;
    }

    public void setSkills(String skills) {
        this.skills = skills;
    }

    public int getScore() {
        return score;
    }

    public void setScore(int score) {
        this.score = score;
    }
}