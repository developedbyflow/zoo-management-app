package com.zoo.userservice.dto;

public class UserDto {

  private Long id;
  private String username;
  private String password;
  private RoleDto role;
  private String email;

  public Long getId() {
    return id;
  }

  public void setId(Long id) {
    this.id = id;
  }

  public String getUsername() {
    return username;
  }

  public void setUsername(String username) {
    this.username = username;
  }

  public String getPassword() {
    return password;
  }

  public void setPassword(String password) {
    this.password = password;
  }

  public RoleDto getRole() {
    return role;
  }

  public void setRole(RoleDto role) {
    this.role = role;
  }

  public String getEmail() {
    return email;
  }

  public void setEmail(String email) {
    this.email = email;
  }

  public static class Builder {
    private final UserDto user = new UserDto();

    public Builder username(String username) {
      user.setUsername(username);
      return this;
    }

    public Builder password(String password) {
      user.setPassword(password);
      return this;
    }

    public Builder role(RoleDto role) {
      user.setRole(role);
      return this;
    }

    public Builder email(String email) {
      user.setEmail(email);
      return this;
    }

    public UserDto build() {
      return user;
    }
  }
}
