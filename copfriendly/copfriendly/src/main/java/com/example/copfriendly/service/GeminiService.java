package com.example.copfriendly.service;

import com.example.copfriendly.config.GeminiConfig;
import com.google.genai.types.GenerateContentResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class GeminiService {
    @Autowired
    private GeminiConfig client;
    public String riskAnalyzer(String complaint)
    {
        GenerateContentResponse response =
                client.getClient().generateContent(
                        "gemini-2.5-flash",
                        "Classify this complaint in a single word as Very High, High, Medium or Low only ,here the complaint should know the severity of the case because i need to inform the cop about it .So please analyze properly where complaint is "+complaint,
                        null);

        return (response.text());
    }
}
