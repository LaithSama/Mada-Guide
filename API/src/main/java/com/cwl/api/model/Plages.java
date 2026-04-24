package com.cwl.api.model;

import jakarta.persistence.*;

import java.util.List;

@Entity
public class Plages {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String region;
    private String description;
    private String fullDescription;
    private double rating;
    private String image;
    private double price;
    private double waterTemp;
    private String bestSeason;
    private String safety;

    @ElementCollection
    private List<String> activities;

    @ElementCollection
    private List<String> amenities;

    public Plages () {}

    public Plages(String name, String region, String description, String fullDescription, double rating, String image, double price, double waterTemp, String bestSeason, String safety, List<String> activities, List<String> amenities) {
        this.name = name;
        this.region = region;
        this.description = description;
        this.fullDescription = fullDescription;
        this.rating = rating;
        this.image = image;
        this.price = price;
        this.waterTemp = waterTemp;
        this.bestSeason = bestSeason;
        this.safety = safety;
        this.activities = activities;
        this.amenities = amenities;
    }

    public Plages(Long id, String name, String region, String description, String fullDescription, double rating, String image, double price, double waterTemp, String bestSeason, String safety, List<String> activities, List<String> amenities) {
        this.id = id;
        this.name = name;
        this.region = region;
        this.description = description;
        this.fullDescription = fullDescription;
        this.rating = rating;
        this.image = image;
        this.price = price;
        this.waterTemp = waterTemp;
        this.bestSeason = bestSeason;
        this.safety = safety;
        this.activities = activities;
        this.amenities = amenities;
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

    public String getRegion() {
        return region;
    }

    public void setRegion(String region) {
        this.region = region;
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

    public double getRating() {
        return rating;
    }

    public void setRating(double rating) {
        this.rating = rating;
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

    public double getWaterTemp() {
        return waterTemp;
    }

    public void setWaterTemp(double waterTemp) {
        this.waterTemp = waterTemp;
    }

    public String getBestSeason() {
        return bestSeason;
    }

    public void setBestSeason(String bestSeason) {
        this.bestSeason = bestSeason;
    }

    public String getSafety() {
        return safety;
    }

    public void setSafety(String safety) {
        this.safety = safety;
    }

    public List<String> getActivities() {
        return activities;
    }

    public void setActivities(List<String> activities) {
        this.activities = activities;
    }

    public List<String> getAmenities() {
        return amenities;
    }

    public void setAmenities(List<String> amenities) {
        this.amenities = amenities;
    }
}
