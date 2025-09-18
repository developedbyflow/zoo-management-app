
package com.zoo.animalservice.observer;

import com.zoo.animalservice.model.Animal;

public interface LoggingObserver {
    void onAnimalSaved(Animal animal);
    void onAnimalDeleted(Long id);
}
