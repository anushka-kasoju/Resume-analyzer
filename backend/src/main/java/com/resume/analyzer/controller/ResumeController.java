package com.resume.analyzer.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.resume.analyzer.model.Resume;
import com.resume.analyzer.service.ResumeService;
@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/resume")
public class ResumeController {

    @Autowired
    private ResumeService resumeService;

    @GetMapping("/testsave")
    public Resume testSaveResume() {
        Resume resume = new Resume("resume.pdf", "Java, Spring Boot, SQL", 85);
        return resumeService.saveResume(resume);
    }

    @GetMapping("/match")
    public String matchSkills() {
        String resumeSkills = "Java, Spring Boot, SQL";
        String jobSkills = "Java, Spring Boot, SQL";

        if (resumeSkills.equalsIgnoreCase(jobSkills)) {
            return "Skills matched for Backend Developer";
        } else {
            return "Skills not matched";
        }
    }
}