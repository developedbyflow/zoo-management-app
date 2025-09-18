package com.zoo.exportservice;

import com.zoo.exportservice.observer.ConsoleLogger;
import com.zoo.exportservice.service.ExportService;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class ExportServiceApplication {
  public static void main(String[] args) {
    SpringApplication.run(ExportServiceApplication.class, args);
  }

  @Bean
  public ApplicationRunner init(ExportService exportService) {
    return args -> {
      exportService.addObserver(new ConsoleLogger());
    };
  }
}
