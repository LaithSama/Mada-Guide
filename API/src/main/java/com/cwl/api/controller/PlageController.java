package com.cwl.api.controller;

import com.cwl.api.model.Plages;
import com.cwl.api.service.PlageService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/plages")
public class PlageController {
    private final PlageService plageService;

    public PlageController(PlageService plageService) {
        this.plageService = plageService;
    }

    @GetMapping
    public List<Plages> getAll() {
        return this.plageService.getAll();
    }

    @PostMapping
    public Plages create(@RequestBody Plages plages) {
        return this.plageService.createPlages(plages);
    }
}
