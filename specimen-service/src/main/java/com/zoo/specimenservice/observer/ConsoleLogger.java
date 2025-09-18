package com.zoo.specimenservice.observer;

import com.zoo.specimenservice.model.Specimen;

public class ConsoleLogger implements LoggingObserver {
    @Override
    public void onSpecimenSaved(Specimen specimen) {
        System.out.println("LOG: Specimen saved: " + specimen.getName()
                + " | age=" + specimen.getAge()
                + " | weight=" + specimen.getWeight()
                + " | location=" + specimen.getLocation()
                + " | animalId=" + specimen.getAnimalId());
    }

    @Override
    public void onSpecimenDeleted(Long id) {
        System.out.println("LOG: Specimen with ID " + id + " was deleted");
    }
}
