package com.cwl.api.repository;

import com.cwl.api.model.Users;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepo extends JpaRepository<Users, Long> {
    public Users findByEmailAndMdp(String email, String mdp);
}
