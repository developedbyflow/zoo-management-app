package com.zoo.userservice.service;

import com.zoo.userservice.adapter.RoleAdapter;
import com.zoo.userservice.adapter.UserAdapter;
import com.zoo.userservice.dto.UserDto;
import com.zoo.userservice.model.Role;
import com.zoo.userservice.model.User;
import com.zoo.userservice.repository.UserRepository;
import com.zoo.userservice.updater.BaseUserUpdater;
import com.zoo.userservice.updater.EmailNotificationUserUpdater;
import com.zoo.userservice.updater.LoggingUserUpdater;
import com.zoo.userservice.updater.RestrictedFieldUpdater;
import com.zoo.userservice.updater.UserUpdater;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class UserService {

  @Autowired
  private final UserRepository userRepository;

  @Autowired
  private final RoleService roleService;

  @Autowired
  private final PasswordEncoder passwordEncoder;

  @Autowired
  private final EmailService emailService;

    public UserService(UserRepository userRepository, RoleService roleService,
        PasswordEncoder passwordEncoder, EmailService emailService) {
        this.userRepository = userRepository;
        this.roleService = roleService;
        this.passwordEncoder = passwordEncoder;
        this.emailService = emailService;
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public UserDto createUser(UserDto userDto) {
      User user = UserAdapter.fromDto(userDto);
      user.setPassword(passwordEncoder.encode(userDto.getPassword()));
      User saved = userRepository.save(user);
      return UserAdapter.toDto(saved);
    }

  public UserDto updateUser(UserDto userDto) {
    User user = userRepository.findById(userDto.getId()).orElseThrow();
    UserUpdater updater = new EmailNotificationUserUpdater(
        new LoggingUserUpdater(
            new RestrictedFieldUpdater(
                new BaseUserUpdater(passwordEncoder))),
        emailService);
    updater.update(user, userDto);
    return UserAdapter.toDto(userRepository.save(user));
  }

    public User getUserByUsername(String username) {
        return userRepository.findByUsername(username);
    }

   public void createUserIfNotExists(String username, String password, String roleName, String email) {
    if (userRepository.findByUsername(username) == null) {
      Role role = roleService.findByName(roleName).orElseThrow();

      UserDto user = new UserDto.Builder()
          .username(username)
          .password(password)
          .role(RoleAdapter.toDto(role))
          .email(email)
          .build();

      createUser(user);
    }
  }

  public void deleteUser(Long id) {
    userRepository.deleteById(id);
  }
}
