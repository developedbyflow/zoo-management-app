package com.zoo.exportservice.controller;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.zoo.exportservice.service.ExportService;
import jakarta.xml.bind.JAXBException;
import java.io.IOException;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/export")
public class ExportController {

  private final ExportService exportService;

  public ExportController(ExportService exportService) {
    this.exportService = exportService;
  }

  @GetMapping(value = "/animals/csv", produces = "text/csv")
  public ResponseEntity<String> exportAnimalsCSV() {
    return ResponseEntity.ok(exportService.exportAnimalsToCSV());
  }

  @GetMapping(value = "/animals/json", produces = "application/json")
  public ResponseEntity<String> exportAnimalsJSON() throws JsonProcessingException {
    return ResponseEntity.ok(exportService.exportAnimalsToJSON());
  }

  @GetMapping(value = "/animals/xml", produces = "application/xml")
  public ResponseEntity<String> exportAnimalsXML() throws JAXBException {
    return ResponseEntity.ok(exportService.exportAnimalsToXML());
  }

  @GetMapping(value = "/animals/doc", produces = "application/vnd.openxmlformats-officedocument.wordprocessingml.document")
  public ResponseEntity<byte[]> exportAnimalsDOC() throws IOException {
    byte[] bytes = exportService.exportAnimalsToDOC();
    return ResponseEntity.ok()
        .header("Content-Disposition", "attachment; filename=animals.docx")
        .body(bytes);
  }

  @GetMapping(value = "/users", produces = "text/csv")
  public ResponseEntity<String> exportUsersCSV() {
    return ResponseEntity.ok(exportService.exportUsersToCSV());
  }
}
