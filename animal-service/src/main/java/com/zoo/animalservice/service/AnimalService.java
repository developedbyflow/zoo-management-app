package com.zoo.animalservice.service;

import com.zoo.animalservice.dto.AnimalDto;
import com.zoo.animalservice.factory.AnimalFactory;
import com.zoo.animalservice.model.Animal;
import com.zoo.animalservice.observer.LoggingObserver;
import com.zoo.animalservice.repository.AnimalRepository;
import java.util.ArrayList;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AnimalService {

    private final List<LoggingObserver> observers = new ArrayList<>();

    @Autowired
    private AnimalFactory animalFactory;

    @Autowired
    private AnimalRepository animalRepository;

    public List<AnimalDto> getAllAnimals() {
        List<AnimalDto> results = animalRepository.findAll()
            .stream()
            .map(animalFactory::toDto)
            .collect(Collectors.toList());
        return results;
    }

    public Animal getAnimal(Long id) {
        return animalRepository.findById(id).orElseThrow();
    }

    public List<Animal> filterByCategory(String category) {
        return animalRepository.findByCategory(category);
    }

    public List<Animal> searchBySpecies(String species) {
        return animalRepository.findBySpeciesContainingIgnoreCase(species);
    }

    public List<Animal> searchAnimals(String species, String category) {
        if (species != null && !species.trim().isEmpty() && category != null && !category.trim().isEmpty()) {
            // Search by both species and category
            return animalRepository.findBySpeciesContainingIgnoreCaseAndCategory(species, category);
        } else if (species != null && !species.trim().isEmpty()) {
            // Search by species only
            return animalRepository.findBySpeciesContainingIgnoreCase(species);
        } else if (category != null && !category.trim().isEmpty()) {
            // Search by category only
            return animalRepository.findByCategory(category);
        } else {
            // No search criteria, return all animals
            return animalRepository.findAll();
        }
    }

    public AnimalDto saveAnimal(AnimalDto animalDto) {
        Animal animal = animalFactory.toEntity(animalDto);
        Animal saved = animalRepository.save(animal);

        notifyAnimalSaved(saved);
        return animalFactory.toDto(saved);
    }

    public void deleteAnimal(Long id) {
        animalRepository.deleteById(id);
        notifyAnimalDeleted(id);
    }

    public void addObserver(LoggingObserver observer) {
        observers.add(observer);
    }

    private void notifyAnimalSaved(Animal animal) {
        for (LoggingObserver observer : observers) {
            observer.onAnimalSaved(animal);
        }
    }

    private void notifyAnimalDeleted(Long id) {
      for (LoggingObserver observer : observers) {
        observer.onAnimalDeleted(id);
      }
  }
}
