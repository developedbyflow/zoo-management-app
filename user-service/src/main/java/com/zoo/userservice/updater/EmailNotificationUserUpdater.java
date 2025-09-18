package com.zoo.userservice.updater;

import com.zoo.userservice.dto.UserDto;
import com.zoo.userservice.model.User;
import com.zoo.userservice.service.EmailService;

public class EmailNotificationUserUpdater implements UserUpdater {
  private final UserUpdater wrapped;
  private final EmailService emailService;

  public EmailNotificationUserUpdater(UserUpdater wrapped, EmailService emailService) {
    this.wrapped = wrapped;
    this.emailService = emailService;
  }

  @Override
  public void update(User user, UserDto dto) {
    wrapped.update(user, dto);
    emailService.sendUserUpdateNotification(user);
  }
}
