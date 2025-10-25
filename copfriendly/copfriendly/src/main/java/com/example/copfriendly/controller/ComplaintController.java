package com.example.copfriendly.controller;

import com.example.copfriendly.model.Complaint;
import com.example.copfriendly.repository.ComplaintRepo;
import com.example.copfriendly.service.ComplaintService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class ComplaintController {
    @Autowired
    private ComplaintService cs;
    @GetMapping("/complaints")
    public List<Complaint> getComplaints() {
        return cs.getAllComplaints();
    }
    @GetMapping("/complaints/user/{status}")
    public List<Complaint> getComplaintsByStatus(@PathVariable("status") String status) {
        return cs.getByStatus(status);
    }
    @GetMapping("/complaints/police/{risk}")
    public List<Complaint> getComplaintsByRisk(@PathVariable("risk") String risk) {
        return cs.getByRisk(risk);
    }
    @PostMapping("/complaints")
    public Complaint addComplaint(@RequestBody Complaint complaint)
    {
        return cs.saveComplaint(complaint);
    }
    @PutMapping("/complaints/update")
    public Complaint updateAccepted(@RequestBody Complaint complaint)
    {
        return cs.updateIsAccepted(complaint);
    }
    @GetMapping("/complaints/station/{code}")
    public List<Complaint> getByStation(@PathVariable String code)
    {
        return cs.getByCode(code);
    }
}
