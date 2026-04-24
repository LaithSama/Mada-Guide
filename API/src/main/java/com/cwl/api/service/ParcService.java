package com.cwl.api.service;

import com.cwl.api.model.Parc;
import com.cwl.api.repository.ParcRepo;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ParcService {
    private final ParcRepo parcRepo;

    public ParcService(ParcRepo parcRepo) {
        this.parcRepo = parcRepo;
    }

    public List<Parc> getAll() {
        return this.parcRepo.findAll();
    }

    public Parc createParc(Parc parc) {
        return parcRepo.save(parc);
    }
}
