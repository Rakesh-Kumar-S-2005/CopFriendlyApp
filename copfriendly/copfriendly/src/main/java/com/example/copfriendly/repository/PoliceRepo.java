package com.example.copfriendly.repository;

import com.example.copfriendly.model.Police;
import com.example.copfriendly.model.Station;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PoliceRepo extends JpaRepository<Police, Long> {
    @Query("select p from Police p where p.username=:name")
    public Police findByUsername(@Param("name") String name);
}
