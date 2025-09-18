package com.zoo.userservice.adapter;

import com.zoo.userservice.dto.RoleDto;
import com.zoo.userservice.model.Role;

public class RoleAdapter {

  public static RoleDto toDto(Role role) {
    if (role == null) return null;

    RoleDto dto = new RoleDto();
    dto.setId(role.getId());
    dto.setName(role.getName());
    return dto;
  }

  public static Role fromDto(RoleDto dto) {
    if (dto == null) return null;

    Role role = new Role();
    role.setId(dto.getId());
    role.setName(dto.getName());
    return role;
  }
}
