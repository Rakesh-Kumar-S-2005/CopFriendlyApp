package com.example.copfriendly.controller;

import com.example.copfriendly.model.User;
import com.example.copfriendly.repository.UserRepo;
import com.example.copfriendly.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class UserController {
    @Autowired
    private UserService userservice;

    @GetMapping("/users")
    public List<User> getAll() {
        return userservice.findAll();
    }

    @PostMapping("/users")
    public User saveUser(@RequestBody User user) {
        return userservice.saveUser(user);
    }
}
