package com.zoo.userservice.updater;

import com.zoo.userservice.adapter.RoleAdapter;
import com.zoo.userservice.dto.UserDto;
import com.zoo.userservice.model.Role;
import com.zoo.userservice.model.User;
import org.springframework.security.crypto.password.PasswordEncoder;

public class BaseUserUpdater implements UserUpdater {

  private final PasswordEncoder passwordEncoder;

  public BaseUserUpdater(PasswordEncoder passwordEncoder) {
    this.passwordEncoder = passwordEncoder;
  }

  @Override
  public void update(User user, UserDto dto) {
    if (dto.getUsername() != null) {
      user.setUsername(dto.getUsername());
    }
    if (dto.getRole() != null) {
      Role newRole = RoleAdapter.fromDto(dto.getRole());
      user.setRole(newRole);
    }
    if (dto.getPassword() != null) {
      user.setPassword(passwordEncoder.encode(dto.getPassword()));
    }
    if (dto.getEmail() != null) {
      user.setEmail(dto.getEmail());
    }
  }
}
