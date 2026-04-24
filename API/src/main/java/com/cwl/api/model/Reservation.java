package com.cwl.api.model;

import jakarta.persistence.*;

@Entity
public class Reservation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String type;          // "Parc" ou "Plage"
    private String destination;   // Nom du parc/plage
    private String date;
    private int persons;
    private double total;
    private String name;
    private String status;        // "Confirmée" ou "En attente"

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private Users user;           // Relation avec ta classe Users

    public Reservation() {}

    // Getters & setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getDestination() { return destination; }
    public void setDestination(String destination) { this.destination = destination; }

    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }

    public int getPersons() { return persons; }
    public void setPersons(int persons) { this.persons = persons; }

    public double getTotal() { return total; }
    public void setTotal(double total) { this.total = total; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Users getUser() { return user; }
    public void setUser(Users user) { this.user = user; }
}
