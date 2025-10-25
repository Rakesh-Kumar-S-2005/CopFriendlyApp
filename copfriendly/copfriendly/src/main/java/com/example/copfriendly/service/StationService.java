package com.example.copfriendly.service;

import com.example.copfriendly.model.Station;
import com.example.copfriendly.repository.StationRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StationService {
    @Autowired
    private StationRepo stationRepo;
    public List<Station> getAll() {
        return stationRepo.findAll();
    }
    public Station save(Station station) {
        return stationRepo.save(station);
    }
    public List<Station> getByDistrict(String district) {
        return stationRepo.getByDistrict(district);
    }
    public List<Station> getByCode(String code) {
        return stationRepo.getByCode(code);
    }
    public List<Station> saveAll(List<Station> stations) {
        return stationRepo.saveAll(stations);
    }
}
