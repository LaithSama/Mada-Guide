package com.cwl.api.model;

import jakarta.persistence.*;

import java.util.List;

@Entity
public class Parc {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String location;
    private String description;
    private String fullDescription;
    private String difficulty;
    private String image;
    private double price;
    private String duration;
    private int maxGroup;

    @ElementCollection
    private List<String> highlights;

    @ElementCollection
    private List<String> includes;

    public Parc () {}

    public Parc(String name, String location, String description, String fullDescription, String difficulty, String image, double price, String duration, int maxGroup, List<String> highlights, List<String> includes) {
        this.name = name;
        this.location = location;
        this.description = description;
        this.fullDescription = fullDescription;
        this.difficulty = difficulty;
        this.image = image;
        this.price = price;
        this.duration = duration;
        this.maxGroup = maxGroup;
        this.highlights = highlights;
        this.includes = includes;
    }

    public Parc(Long id, String name, String location, String description, String fullDescription, String difficulty, String image, double price, String duration, int maxGroup, List<String> highlights, List<String> includes) {
        this.id = id;
        this.name = name;
        this.location = location;
        this.description = description;
        this.fullDescription = fullDescription;
        this.difficulty = difficulty;
        this.image = image;
        this.price = price;
        this.duration = duration;
        this.maxGroup = maxGroup;
        this.highlights = highlights;
        this.includes = includes;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getFullDescription() {
        return fullDescription;
    }

    public void setFullDescription(String fullDescription) {
        this.fullDescription = fullDescription;
    }

    public String getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(String difficulty) {
        this.difficulty = difficulty;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public String getDuration() {
        return duration;
    }

    public void setDuration(String duration) {
        this.duration = duration;
    }

    public int getMaxGroup() {
        return maxGroup;
    }

    public void setMaxGroup(int maxGroup) {
        this.maxGroup = maxGroup;
    }

    public List<String> getHighlights() {
        return highlights;
    }

    public void setHighlights(List<String> highlights) {
        this.highlights = highlights;
    }

    public List<String> getIncludes() {
        return includes;
    }

    public void setIncludes(List<String> includes) {
        this.includes = includes;
    }
}
