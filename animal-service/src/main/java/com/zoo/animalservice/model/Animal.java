package com.zoo.animalservice.model;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;

@Entity
public class Animal {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String species;
    private String category;
    private String diet;
    private String habitat;

    private String imageUrl1;
    private String imageUrl2;
    private String imageUrl3;

    private double avgWeight;
    private int avgAge;

  public Animal(){}

  // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getSpecies() { return species; }
    public void setSpecies(String species) { this.species = species; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getDiet() { return diet; }
    public void setDiet(String diet) { this.diet = diet; }

    public String getHabitat() { return habitat; }
    public void setHabitat(String habitat) { this.habitat = habitat; }

  public static class Builder {
    private final Animal animal = new Animal();

    public Builder id(Long id) {
      animal.setId(id);
      return this;
    }

    public Builder species(String species) {
      animal.setSpecies(species);
      return this;
    }

    public Builder category(String category) {
      animal.setCategory(category);
      return this;
    }

    public Builder diet(String diet) {
      animal.setDiet(diet);
      return this;
    }

    public Builder habitat(String habitat) {
      animal.setHabitat(habitat);
      return this;
    }

    public Animal build() {
      return animal;
    }
  }
}
