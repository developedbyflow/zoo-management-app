package com.zoo.userservice.controller;

import com.zoo.userservice.dto.UserDto;
import com.zoo.userservice.service.UserService;
import com.zoo.userservice.model.User;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }

    @PostMapping
    public UserDto createUser(@RequestBody UserDto user) {
        return userService.createUser(user);
    }

    @PutMapping
    public UserDto updateUser(@RequestBody UserDto userDto) {
        UserDto updated = userService.updateUser(userDto);
        return updated;
    }

    @DeleteMapping("/{id}")
    public void deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
    }
}
