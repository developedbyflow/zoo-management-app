package com.zoo.specimenservice.observer;

import com.zoo.specimenservice.model.Specimen;

public interface LoggingObserver {
    void onSpecimenSaved(Specimen specimen);
    void onSpecimenDeleted(Long id);
}
