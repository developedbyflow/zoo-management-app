package com.zoo.exportservice.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.zoo.exportservice.domain.AnimalDto;
import com.zoo.exportservice.domain.UserDto;
import com.zoo.exportservice.observer.LoggingObserver;
import jakarta.xml.bind.JAXBContext;
import jakarta.xml.bind.JAXBException;
import jakarta.xml.bind.Marshaller;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.StringWriter;
import java.util.ArrayList;
import java.util.List;
import org.apache.poi.xwpf.usermodel.XWPFDocument;
import org.apache.poi.xwpf.usermodel.XWPFTable;
import org.apache.poi.xwpf.usermodel.XWPFTableRow;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ExportService {

  private final List<LoggingObserver> observers = new ArrayList<>();

  @Autowired
  private AnimalServiceClient animalServiceClient;

  @Autowired
  private UserServiceClient userServiceClient;

  public String exportAnimalsToCSV() {
    List<AnimalDto> animals = animalServiceClient.getAnimals();
    StringBuilder sb = new StringBuilder("ID,Species,Category,Diet,Habitat\n");
    for (AnimalDto a : animals) {
      sb.append(String.format("%d,%s,%s,%s,%s\n", a.getId(), a.getSpecies(), a.getCategory(), a.getDiet(), a.getHabitat()));
    }
    return sb.toString();
  }

  public String exportUsersToCSV() {
    List<UserDto> users = userServiceClient.getUsers();
    StringBuilder sb = new StringBuilder("ID,Username,Email,Role\n");
    for (UserDto u : users) {
      sb.append(String.format("%d,%s,%s,%s\n", u.getId(), u.getUsername(), u.getEmail(), u.getRole().getName()));
    }
    notifyUsersExported();
    return sb.toString();
  }

  public String exportAnimalsToJSON() throws JsonProcessingException {
    List<AnimalDto> animals = animalServiceClient.getAnimals();
    ObjectMapper mapper = new ObjectMapper();
    return mapper.writerWithDefaultPrettyPrinter().writeValueAsString(animals);
  }

  public String exportAnimalsToXML() throws JAXBException {
    List<AnimalDto> animals = animalServiceClient.getAnimals();
    JAXBContext context = JAXBContext.newInstance(ExportWrapper.class);
    Marshaller marshaller = context.createMarshaller();
    marshaller.setProperty(Marshaller.JAXB_FORMATTED_OUTPUT, true);

    ExportWrapper wrapper = new ExportWrapper();
    wrapper.setAnimals(animals);

    StringWriter writer = new StringWriter();
    marshaller.marshal(wrapper, writer);
    return writer.toString();
  }

  public byte[] exportAnimalsToDOC() throws IOException {
    List<AnimalDto> animals = animalServiceClient.getAnimals();
    XWPFDocument doc = new XWPFDocument();
    XWPFTable table = doc.createTable();

    XWPFTableRow header = table.getRow(0);
    header.getCell(0).setText("ID");
    header.addNewTableCell().setText("Species");
    header.addNewTableCell().setText("Category");
    header.addNewTableCell().setText("Diet");
    header.addNewTableCell().setText("Habitat");

    for (AnimalDto a : animals) {
      XWPFTableRow row = table.createRow();
      row.getCell(0).setText(String.valueOf(a.getId()));
      row.getCell(1).setText(a.getSpecies());
      row.getCell(2).setText(a.getCategory());
      row.getCell(3).setText(a.getDiet());
      row.getCell(4).setText(a.getHabitat());
    }

    ByteArrayOutputStream out = new ByteArrayOutputStream();
    doc.write(out);
    doc.close();
    notifyAnimalsExported();
    return out.toByteArray();
  }

  public void addObserver(LoggingObserver observer) {
    observers.add(observer);
  }

  private void notifyAnimalsExported() {
    for (LoggingObserver observer : observers) {
      observer.onAnimalsExport();
    }
  }
  private void notifyUsersExported() {
    for (LoggingObserver observer : observers) {
      observer.onUsersExport();
    }
  }
}
