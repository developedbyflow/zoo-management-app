package com.zoo.specimenservice.model;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;

@Entity
public class Specimen {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String name;
  private int age;
  private double weight;
  private String location;

  private String imageUrl1;
  private String imageUrl2;
  private String imageUrl3;

  private Long animalId;

  public Specimen() {}

  // Getters and Setters
  public Long getId() { return id; }
  public void setId(Long id) { this.id = id; }

  public String getName() { return name; }
  public void setName(String name) { this.name = name; }

  public int getAge() { return age; }
  public void setAge(int age) { this.age = age; }

  public double getWeight() { return weight; }
  public void setWeight(double weight) { this.weight = weight; }

  public String getLocation() { return location; }
  public void setLocation(String location) { this.location = location; }

  public String getImageUrl1() { return imageUrl1; }
  public void setImageUrl1(String imageUrl1) { this.imageUrl1 = imageUrl1; }

  public String getImageUrl2() { return imageUrl2; }
  public void setImageUrl2(String imageUrl2) { this.imageUrl2 = imageUrl2; }

  public String getImageUrl3() { return imageUrl3; }
  public void setImageUrl3(String imageUrl3) { this.imageUrl3 = imageUrl3; }

  public Long getAnimalId() { return animalId; }
  public void setAnimalId(Long animalId) { this.animalId = animalId; }

  // Builder identic ca în Animal
  public static class Builder {
    private final Specimen specimen = new Specimen();

    public Builder id(Long id) {
      specimen.setId(id);
      return this;
    }

    public Builder name(String name) {
      specimen.setName(name);
      return this;
    }

    public Builder age(int age) {
      specimen.setAge(age);
      return this;
    }

    public Builder weight(double weight) {
      specimen.setWeight(weight);
      return this;
    }

    public Builder location(String location) {
      specimen.setLocation(location);
      return this;
    }

    public Builder imageUrl1(String imageUrl1) {
      specimen.setImageUrl1(imageUrl1);
      return this;
    }

    public Builder imageUrl2(String imageUrl2) {
      specimen.setImageUrl2(imageUrl2);
      return this;
    }

    public Builder imageUrl3(String imageUrl3) {
      specimen.setImageUrl3(imageUrl3);
      return this;
    }

    public Builder animalId(Long animalId) {
      specimen.setAnimalId(animalId);
      return this;
    }

    public Specimen build() {
      return specimen;
    }
  }
}
