package com.resume.analyzer.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.resume.analyzer.model.JobRole;

public interface JobRoleRepository extends JpaRepository<JobRole, Long> {
}