package com.cwl.api.service;

import com.cwl.api.model.Parc;
import com.cwl.api.model.Plages;
import com.cwl.api.repository.PlageRepo;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PlageService {
    private final PlageRepo plageRepo;

    public PlageService(PlageRepo plageRepo) {
        this.plageRepo = plageRepo;
    }

    public List<Plages> getAll() {
        return this.plageRepo.findAll();
    }

    public Plages createPlages(Plages plages) {
        return this.plageRepo.save(plages);
    }
}
