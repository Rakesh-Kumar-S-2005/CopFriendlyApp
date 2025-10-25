package com.example.copfriendly.repository;

import com.example.copfriendly.model.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ComplaintRepo extends JpaRepository<Complaint,Long> {
    @Query("Select c from Complaint c where c.riskLevel=:risk")
    public List<Complaint> findByRiskLevel(@Param("risk") String risk);
    @Query("Select c from Complaint c where c.isAccepted=:status")
    public List<Complaint> findByIsAccepted(@Param("status") String status);
    @Query("Select c from Complaint c where c.police_station=:code")
    public List<Complaint> findByPoliceStation(@Param("code") String code);
}
