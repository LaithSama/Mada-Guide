package com.cwl.api.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Users {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String nomCpl;
    private String email;
    private String mdp;

    public Users () {}

    public Users(String nomCpl, String email, String mdp) {
        this.nomCpl = nomCpl;
        this.email = email;
        this.mdp = mdp;
    }

    public Users(Long id, String nomCpl, String email, String mdp) {
        this.id = id;
        this.nomCpl = nomCpl;
        this.email = email;
        this.mdp = mdp;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNomCpl() {
        return nomCpl;
    }

    public void setNomCpl(String nomCpl) {
        this.nomCpl = nomCpl;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getMdp() {
        return mdp;
    }

    public void setMdp(String mdp) {
        this.mdp = mdp;
    }
}
