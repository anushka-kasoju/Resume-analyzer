package com.resume.analyzer.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.resume.analyzer.model.JobRole;
import com.resume.analyzer.service.JobRoleService;

@RestController
@RequestMapping("/jobrole")
public class JobRoleController {

    @Autowired
    private JobRoleService jobRoleService;

    @GetMapping("/testsave")
    public JobRole testSaveJobRole() {
        JobRole jobRole = new JobRole("Backend Developer", "Java, Spring Boot, SQL");
        return jobRoleService.saveJobRole(jobRole);
    }
}