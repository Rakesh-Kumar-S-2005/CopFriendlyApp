package com.example.copfriendly.controller;

import com.example.copfriendly.model.Station;
import com.example.copfriendly.service.StationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class StationController {
    @Autowired
    private StationService stationService;
    @GetMapping("/stations")
    public List<Station> getStations() {
       return stationService.getAll();
    }
    @PostMapping("/stations")
    public Station save(@RequestBody Station station) {
        return stationService.save(station);
    }
    @GetMapping("/station/place/{district}")
    public List<Station> getByDistrict(@PathVariable("district") String district) {
        return stationService.getByDistrict(district);
    }
    @GetMapping("/station/code/{code}")
    public List<Station> getByCode(@PathVariable("code") String code) {
        return stationService.getByCode(code);
    }
    @PostMapping("/stations/all")
    public List<Station> saveAll(@RequestBody List<Station> stations) {
        return stationService.saveAll(stations);
    }
}
