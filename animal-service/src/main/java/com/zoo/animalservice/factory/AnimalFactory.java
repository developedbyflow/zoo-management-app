package com.zoo.animalservice.factory;

import com.zoo.animalservice.dto.AnimalDto;
import com.zoo.animalservice.model.Animal;
import org.springframework.stereotype.Component;

@Component
public class AnimalFactory {

  public Animal toEntity(AnimalDto dto) {
    return new Animal.Builder()
        .id(dto.getId())
        .species(dto.getSpecies())
        .category(dto.getCategory())
        .diet(dto.getDiet())
        .habitat(dto.getHabitat())
        .build();
  }

  public AnimalDto toDto(Animal entity) {
    return new AnimalDto.Builder()
        .id(entity.getId())
        .species(entity.getSpecies())
        .category(entity.getCategory())
        .diet(entity.getDiet())
        .habitat(entity.getHabitat())
        .build();
  }
}
