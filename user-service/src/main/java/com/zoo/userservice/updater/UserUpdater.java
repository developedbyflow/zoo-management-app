package com.zoo.userservice.updater;

import com.zoo.userservice.dto.UserDto;
import com.zoo.userservice.model.User;

public interface UserUpdater {
  void update(User user, UserDto dto);
}
