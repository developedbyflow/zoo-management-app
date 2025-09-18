package com.zoo.animalservice.controller;

import com.zoo.animalservice.dto.AnimalDto;
import com.zoo.animalservice.model.Animal;
import com.zoo.animalservice.service.AnimalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/animals")
public class AnimalController {

    @Autowired
    private AnimalService animalService;

    @GetMapping
    public ResponseEntity<List<AnimalDto>> getAllAnimals() {
      List<AnimalDto> result = animalService.getAllAnimals();
      return ResponseEntity.ok(result);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Animal> getAnimal(@PathVariable Long id) {
      Animal animal = animalService.getAnimal(id);
      return ResponseEntity.ok(animal);
    }

    @GetMapping("/filter")
    public List<Animal> filterByCategory(@RequestParam String category) {
        return animalService.filterByCategory(category);
    }

    @GetMapping("/search")
    public List<Animal> searchBySpecies(@RequestParam String species) {
        return animalService.searchBySpecies(species);
    }

    @PostMapping
    public ResponseEntity<AnimalDto> addAnimal(@RequestBody AnimalDto animalDto) {
      AnimalDto saved = animalService.saveAnimal(animalDto);
      return ResponseEntity.ok(saved);
   }

    @PutMapping
    public ResponseEntity<AnimalDto> updateAnimal(@RequestBody AnimalDto animalDto) {
      AnimalDto saved = animalService.saveAnimal(animalDto);
      return ResponseEntity.ok(saved);
    }

  @DeleteMapping("/{id}")
    public void deleteAnimal(@PathVariable Long id) {
        animalService.deleteAnimal(id);
    }

}
