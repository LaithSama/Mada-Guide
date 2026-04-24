package com.cwl.api.service;

import com.cwl.api.model.Category;
import com.cwl.api.model.Users;
import com.cwl.api.repository.CategoryRepo;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CategoryService {
    private final CategoryRepo categoryRepo;

    public CategoryService(CategoryRepo categoryRepo) {
        this.categoryRepo = categoryRepo;
    }

    public List<Category> getAll() {
        return this.categoryRepo.findAll();
    }

}
