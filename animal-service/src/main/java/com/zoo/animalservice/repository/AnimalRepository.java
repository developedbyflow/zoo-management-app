package com.zoo.animalservice.repository;

import com.zoo.animalservice.model.Animal;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import org.springframework.stereotype.Repository;

@Repository
public interface AnimalRepository extends JpaRepository<Animal, Long> {
    Optional<Animal> findById(Long id);
    List<Animal> findByCategory(String category);
    List<Animal> findBySpeciesContainingIgnoreCase(String species);
    List<Animal> findBySpeciesContainingIgnoreCaseAndCategory(String species, String category);
}
