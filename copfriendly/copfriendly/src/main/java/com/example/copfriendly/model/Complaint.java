package com.example.copfriendly.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Value;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor

public class Complaint {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String aadharNumber;
    private String compliant_description;
    private String place;
    @Value("${app.initial}")
    private String isAccepted;
    private String contactDetails;
    @Value("")
    private String riskLevel;//high and medium and low
    private String police_station;
}
