package com.resume.analyzer.model;

import jakarta.persistence.*;

@Entity
@Table(name = "job_roles")
public class JobRole {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String roleName;
    private String requiredSkills;

    public JobRole() {
    }

    public JobRole(String roleName, String requiredSkills) {
        this.roleName = roleName;
        this.requiredSkills = requiredSkills;
    }

    public Long getId() {
        return id;
    }

    public String getRoleName() {
        return roleName;
    }

    public void setRoleName(String roleName) {
        this.roleName = roleName;
    }

    public String getRequiredSkills() {
        return requiredSkills;
    }

    public void setRequiredSkills(String requiredSkills) {
        this.requiredSkills = requiredSkills;
    }
}