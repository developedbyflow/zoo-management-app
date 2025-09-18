package com.zoo.userservice.config;

import com.zoo.userservice.service.RoleService;
import com.zoo.userservice.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class RoleInitializer {

  @Autowired
  UserService userService;

  @Autowired
  RoleService roleService;

  @Bean
  public CommandLineRunner initData() {
    return args -> {
      List<String> roles = List.of("EMPLOYEE", "MANAGER", "ADMIN");

      roleService.addRoles(roles);

      userService.createUserIfNotExists("employee", "pass", "EMPLOYEE", "employee@test.com");
      userService.createUserIfNotExists("manager", "pass", "MANAGER", "manager@test.com");
      userService.createUserIfNotExists("admin", "adminpass", "ADMIN", "admin@test.com");

      System.out.println("Default roles and users initialized.");
    };
  }

}
