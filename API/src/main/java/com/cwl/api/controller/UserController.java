package com.cwl.api.controller;

import com.cwl.api.model.Users;
import org.springframework.web.bind.annotation.*;
import com.cwl.api.service.UserService;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping
    public List<Users> getAll() {
        return this.userService.getAll();
    }

    @PostMapping
    public Users create(@RequestBody Users user) {
        return this.userService.createUser(user);
    }

    @PostMapping("/login")
    public Users login(@RequestBody Users user) {
        Users existant = this.userService.login(user.getEmail(), user.getMdp());
        if (existant != null) {
            return existant;
        } else {
            return null;
        }
    }
}
