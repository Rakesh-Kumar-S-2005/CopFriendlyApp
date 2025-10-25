package com.example.copfriendly.service;

import com.example.copfriendly.model.User;
import com.example.copfriendly.repository.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {
    @Autowired
    private UserRepo userRepo;

    public User saveUser(User user) {
        return userRepo.save(user);
    }
    public List<User> findAll() {
        return userRepo.findAll();
    }
}
