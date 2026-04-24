package com.cwl.api.controller;

import com.cwl.api.model.Parc;
import com.cwl.api.service.ParcService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/parcs")
public class ParcController {
    private final ParcService parcService;

    public ParcController(ParcService parcService) {
        this.parcService = parcService;
    }

    @GetMapping
    public List<Parc> getAll() {
        return this.parcService.getAll();
    }

    @PostMapping
    public Parc create(@RequestBody Parc parc) {
        return this.parcService.createParc(parc);
    }
}
