package com.zoo.specimenservice.controller;

import com.zoo.specimenservice.dto.SpecimenDto;
import com.zoo.specimenservice.service.SpecimenService;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/specimens")
public class SpecimenController {

  @Autowired
  private SpecimenService specimenService;

  @GetMapping
  public List<SpecimenDto> getAll() {
    return specimenService.getAllSpecimens();
  }

  @PostMapping
  public SpecimenDto create(@RequestBody SpecimenDto dto) {
    return specimenService.createSpecimen(dto);
  }

  @PutMapping("/{id}")
  public SpecimenDto update(@PathVariable Long id, @RequestBody SpecimenDto dto) {
    return specimenService.updateSpecimen(id, dto);
  }

  @DeleteMapping("/{id}")
  public void delete(@PathVariable Long id) {
    specimenService.deleteSpecimen(id);
  }
}
