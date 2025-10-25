package com.example.copfriendly.repository;

import com.example.copfriendly.model.Station;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StationRepo extends JpaRepository<Station, Long> {
    @Query("Select s from Station s where s.district=:district")
    public List<Station> getByDistrict(@Param("district") String district);
    @Query("Select s from Station s where s.stationCode=:code")
    public List<Station> getByCode(@Param("code") String code);

}
