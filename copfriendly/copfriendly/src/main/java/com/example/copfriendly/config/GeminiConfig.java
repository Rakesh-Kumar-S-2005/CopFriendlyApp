package com.example.copfriendly.config;

import com.google.genai.Client;
import com.google.genai.Models;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class GeminiConfig {
    @Bean
    public Models getClient() {
        return Client.builder().apiKey("AIzaSyCbbuJ_tFhz8Afi-jIKA9QbVwGnc-U-_cM").build().models;
    }
}
