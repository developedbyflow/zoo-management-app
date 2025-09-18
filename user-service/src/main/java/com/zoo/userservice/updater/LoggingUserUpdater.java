package com.zoo.userservice.updater;

import com.zoo.userservice.dto.UserDto;
import com.zoo.userservice.model.User;

public class LoggingUserUpdater implements UserUpdater {
  private final UserUpdater wrapped;

  public LoggingUserUpdater(UserUpdater wrapped) {
    this.wrapped = wrapped;
  }

  @Override
  public void update(User user, UserDto dto) {
    System.out.println("[LOG] Updating user: " + user.getUsername());
    wrapped.update(user, dto);
    System.out.println("[LOG] Update complete for: " + user.getUsername());
  }
}
