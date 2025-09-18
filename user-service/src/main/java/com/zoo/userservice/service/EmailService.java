package com.zoo.userservice.service;

import com.zoo.userservice.model.User;

public interface EmailService {
  void sendUserUpdateNotification(User user);
}
