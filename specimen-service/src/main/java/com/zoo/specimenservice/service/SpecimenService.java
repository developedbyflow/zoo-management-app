package com.zoo.specimenservice.service;

import com.zoo.specimenservice.dto.SpecimenDto;
import com.zoo.specimenservice.factory.SpecimenFactory;
import com.zoo.specimenservice.model.Specimen;
import com.zoo.specimenservice.observer.ConsoleLogger;
import com.zoo.specimenservice.observer.LoggingObserver;
import com.zoo.specimenservice.repository.SpecimenRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.annotation.PostConstruct;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class SpecimenService {

    @Autowired
    private SpecimenRepository repo;

    @Autowired
    private AnimalServiceClient animalServiceClient;

    @Autowired
    private SpecimenFactory specimenFactory;

    private final List<LoggingObserver> observers = new ArrayList<>();

    @PostConstruct
    public void initLogger() {
        addObserver(new ConsoleLogger());
    }

    public void addObserver(LoggingObserver observer) {
        observers.add(observer);
    }

    private void notifySpecimenSaved(Specimen specimen) {
        for (LoggingObserver observer : observers) {
            observer.onSpecimenSaved(specimen);
        }
    }

    private void notifySpecimenDeleted(Long id) {
        for (LoggingObserver observer : observers) {
            observer.onSpecimenDeleted(id);
        }
    }

    public List<SpecimenDto> getAllSpecimens() {
        return repo.findAll().stream()
                .map(specimenFactory::toDto)
                .collect(Collectors.toList());
    }

    public SpecimenDto createSpecimen(SpecimenDto dto) {
        if (!animalServiceClient.animalExists(dto.getAnimalId())) {
            throw new IllegalArgumentException("Invalid animal ID: " + dto.getAnimalId());
        }
        Specimen saved = repo.save(specimenFactory.toEntity(dto));
        notifySpecimenSaved(saved);
        return specimenFactory.toDto(saved);
    }

    public SpecimenDto updateSpecimen(Long id, SpecimenDto dto) {
        if (!animalServiceClient.animalExists(dto.getAnimalId())) {
            throw new IllegalArgumentException("Invalid animal ID: " + dto.getAnimalId());
        }
        repo.findById(id).orElseThrow(); // Just to trigger 404 if not exists
        Specimen updated = specimenFactory.toEntity(dto);
        updated.setId(id);
        updated = repo.save(updated);
        notifySpecimenSaved(updated);
        return specimenFactory.toDto(updated);
    }

    public void deleteSpecimen(Long id) {
        repo.deleteById(id);
        notifySpecimenDeleted(id);
    }
}
