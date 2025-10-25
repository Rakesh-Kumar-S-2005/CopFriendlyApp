package com.example.copfriendly.service;

import com.example.copfriendly.model.Police;
import com.example.copfriendly.repository.PoliceRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PoliceService {
    @Autowired
    private PoliceRepo policeRepo;
    public List<Police> findAll() {
        return policeRepo.findAll();
    }
    public Police save(Police police) {
        return policeRepo.save(police);
    }
    public Police findByUsername(String username) {
        return policeRepo.findByUsername(username);
    }
}
