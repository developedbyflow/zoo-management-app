package com.zoo.exportservice.service;

import com.zoo.exportservice.domain.AnimalDto;
import jakarta.xml.bind.annotation.XmlElement;
import jakarta.xml.bind.annotation.XmlRootElement;

import java.util.List;

@XmlRootElement(name = "animals")
public class ExportWrapper {
  private List<AnimalDto> animals;

  @XmlElement(name = "animal")
  public List<AnimalDto> getAnimals() {
    return animals;
  }

  public void setAnimals(List<AnimalDto> animals) {
    this.animals = animals;
  }
}
