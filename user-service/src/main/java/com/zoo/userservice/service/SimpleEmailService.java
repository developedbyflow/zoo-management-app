package com.zoo.userservice.service;

import com.zoo.userservice.model.User;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class SimpleEmailService implements EmailService {

  private final JavaMailSender mailSender;

  public SimpleEmailService(JavaMailSender mailSender) {
    this.mailSender = mailSender;
  }

  @Override
  public void sendUserUpdateNotification(User user) {
    SimpleMailMessage message = new SimpleMailMessage();
    message.setTo(user.getEmail());
    message.setSubject("Your account has been updated");
    message.setText("Hello " + user.getUsername() + ", your account details were recently updated.");

    mailSender.send(message);
    System.out.println("[MAILTRAP] Email sent to Mailtrap inbox.");
  }
}
