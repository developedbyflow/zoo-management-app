package com.zoo.userservice.updater;

import com.zoo.userservice.dto.UserDto;
import com.zoo.userservice.model.User;

public class RestrictedFieldUpdater implements UserUpdater {
  private final UserUpdater wrapped;

  public RestrictedFieldUpdater(UserUpdater wrapped) {
    this.wrapped = wrapped;
  }

  @Override
  public void update(User user, UserDto dto) {
    if ("admin".equalsIgnoreCase(user.getUsername()) && dto.getRole() != null) {
      System.out.println("[SECURITY] Role update not allowed for admin.");
    } else {
      wrapped.update(user, dto);
    }
  }
}
