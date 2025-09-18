package com.zoo.specimenservice.repository;

import com.zoo.specimenservice.model.Specimen;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SpecimenRepository extends JpaRepository<Specimen, Long> {
  List<Specimen> findByAnimalId(Long animalId);
}
