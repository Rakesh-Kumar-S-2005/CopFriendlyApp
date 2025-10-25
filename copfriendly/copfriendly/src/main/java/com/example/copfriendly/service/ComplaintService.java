package com.example.copfriendly.service;

//import com.example.copfriendly.ai_service.RiskAnalyzer;
import com.example.copfriendly.model.Complaint;
import com.example.copfriendly.repository.ComplaintRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ComplaintService {
    @Autowired
    private GeminiService gs ;
    @Autowired
    private ComplaintRepo cr;
    public List<Complaint> getAllComplaints()
    {
        return cr.findAll();
    }
    public Complaint saveComplaint(Complaint compliant)
    {
        compliant.setRiskLevel(gs.riskAnalyzer(compliant.getCompliant_description()).toLowerCase());
        cr.save(compliant);
        return compliant;
    }
    public List<Complaint> getByRisk(String risk)
    {
        return cr.findByRiskLevel(risk);
    }
    public List<Complaint> getByStatus(String status)
    {
        return cr.findByIsAccepted(status);
    }
    public Complaint updateIsAccepted(Complaint compliant)
    {
        Complaint c=cr.findById(compliant.getId()).get();
        c.setIsAccepted(compliant.getIsAccepted());
        cr.save(c);
        return c;
    }
    public List<Complaint> getByCode(String code)
    {
        return cr.findByPoliceStation(code);
    }
}
