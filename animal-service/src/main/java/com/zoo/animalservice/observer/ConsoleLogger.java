
package com.zoo.animalservice.observer;

import com.zoo.animalservice.model.Animal;

public class ConsoleLogger implements LoggingObserver {
    @Override
    public void onAnimalSaved(Animal animal) {
        System.out.println("LOG: Animal saved: " + animal.getSpecies()
            + " ," + animal.getCategory()
            + " ," + animal.getDiet()
            + " ," + animal.getHabitat()
        );
    }

    @Override
    public void onAnimalDeleted(Long id) {
        System.out.println("LOG: Animal with ID " + id + " was deleted");
    }
}
