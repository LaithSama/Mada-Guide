package com.cwl.api.service;

import com.cwl.api.model.Users;
import org.springframework.stereotype.Service;
import com.cwl.api.repository.UserRepo;

import java.util.List;

@Service
public class UserService {
    private final UserRepo userRepo;

    public UserService(UserRepo userRepo) {
        this.userRepo = userRepo;
    }

    public List<Users> getAll() {
        return this.userRepo.findAll();
    }

    public Users createUser(Users user) {
        return this.userRepo.save(user);
    }

    public Users login(String email, String mdp) {
        return this.userRepo.findByEmailAndMdp(email, mdp);
    }
}
