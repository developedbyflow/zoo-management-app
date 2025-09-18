package com.zoo.userservice.adapter;

import com.zoo.userservice.dto.UserDto;
import com.zoo.userservice.model.User;

public class UserAdapter {

  public static UserDto toDto(User user) {
    if (user == null) return null;

    UserDto dto = new UserDto();
    dto.setId(user.getId());
    dto.setUsername(user.getUsername());
    dto.setRole(RoleAdapter.toDto(user.getRole()));
    dto.setEmail(user.getEmail());
    return dto;
  }

  public static User fromDto(UserDto dto) {
    if (dto == null) return null;

    User user = new User();
    user.setId(dto.getId());
    user.setUsername(dto.getUsername());
    user.setRole(RoleAdapter.fromDto(dto.getRole()));
    user.setEmail(dto.getEmail());
    return user;
  }
}
