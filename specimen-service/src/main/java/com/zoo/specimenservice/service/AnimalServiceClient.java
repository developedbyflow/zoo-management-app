package com.zoo.specimenservice.service;

import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
public class AnimalServiceClient {

    private final RestTemplate restTemplate;

    public AnimalServiceClient() {
        this.restTemplate = new RestTemplate();
    }

    public boolean animalExists(Long animalId) {
        try {
            String url = "http://localhost:8081/animals/" + animalId;
            restTemplate.getForObject(url, Object.class);
            return true;
        } catch (Exception e) {
            return false;
        }
    }
}
