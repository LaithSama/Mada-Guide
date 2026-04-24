package com.cwl.api.repository;

import com.cwl.api.model.Plages;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PlageRepo extends JpaRepository<Plages, Long> {
}
