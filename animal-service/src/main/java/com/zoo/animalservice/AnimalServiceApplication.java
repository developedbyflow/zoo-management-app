package com.zoo.animalservice;

import com.zoo.animalservice.observer.ConsoleLogger;
import com.zoo.animalservice.service.AnimalService;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class AnimalServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(AnimalServiceApplication.class, args);
    }

  @Bean
  public ApplicationRunner init(AnimalService animalService) {
    return args -> {
      animalService.addObserver(new ConsoleLogger());
    };
  }
}
