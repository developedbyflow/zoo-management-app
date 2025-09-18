package com.zoo.animalservice.dto;

import java.util.List;

public class AnimalDto {
  private Long id;
  private String species;
  private String category;
  private String diet;
  private String habitat;

  public AnimalDto() {}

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
    private final AnimalDto animal = new AnimalDto();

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

    public AnimalDto build() {
      return animal;
    }
  }
}
