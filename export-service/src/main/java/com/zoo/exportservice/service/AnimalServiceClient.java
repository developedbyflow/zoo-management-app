package com.zoo.exportservice.service;

import com.zoo.exportservice.domain.AnimalDto;
import java.util.Arrays;
import java.util.List;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

@Component
public class AnimalServiceClient {

    private final RestTemplate restTemplate;

    public AnimalServiceClient() {
        this.restTemplate = new RestTemplate();
    }


    public List<AnimalDto> getAnimals() {
        try {
            String url = "http://localhost:8081/animals/";

            HttpHeaders headers = new HttpHeaders();
            headers.set("Authorization", getCurrentToken());
            HttpEntity<?> entity = new HttpEntity<>(headers);

            ResponseEntity<AnimalDto[]> response = restTemplate.exchange(
                url, HttpMethod.GET, entity, AnimalDto[].class);

            return Arrays.asList(response.getBody());
        } catch (Exception e) {
            e.printStackTrace();
            return List.of();
        }
    }

    private String getCurrentToken() {
        ServletRequestAttributes attr = (ServletRequestAttributes) RequestContextHolder.getRequestAttributes();
        String token = attr.getRequest().getHeader("Authorization");
        return token != null ? token : "";
    }
}

