package com.cwl.api.repository;

import com.cwl.api.model.Parc;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ParcRepo extends JpaRepository<Parc, Long> {
}
