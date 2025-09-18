package com.zoo.userservice.service;

import com.zoo.userservice.model.Role;
import com.zoo.userservice.repository.RoleRepository;
import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class RoleService {

  @Autowired
  private final RoleRepository roleRepository;

  public RoleService(RoleRepository roleRepository) {
    this.roleRepository = roleRepository;
  }

  public void addRoles(List<String> roles) {
    for (String roleName : roles) {
        roleRepository.findByName(roleName).orElseGet(() -> {
        Role role = new Role();
        role.setName(roleName);
        return roleRepository.save(role);
      });
    }
  }

  public Optional<Role> findByName(String name) {
    return roleRepository.findByName(name);
  }

  public List<Role> getAllRoles() {
    return roleRepository.findAll();
  }

}
