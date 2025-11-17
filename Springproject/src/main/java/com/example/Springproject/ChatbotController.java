package com.example.Springproject;

import com.example.Springproject.service.ChatbotService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/chatbot")
@CrossOrigin(origins = "http://localhost:9080")
public class ChatbotController {

    @Autowired
    private ChatbotService chatbotService;

    @PostMapping("/chat")
    public ResponseEntity<Map<String, String>> chat(@RequestBody Map<String, String> request) {
        String message = request.get("message");
        String sessionId = request.getOrDefault("sessionId", "default");
        
        if (message == null || message.trim().isEmpty()) {
            Map<String, String> response = new HashMap<>();
            response.put("error", "Message cannot be empty");
            return ResponseEntity.badRequest().body(response);
        }

        try {
            String response = chatbotService.getChatResponse(message, sessionId);
            Map<String, String> result = new HashMap<>();
            result.put("response", response);
            result.put("sessionId", sessionId);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            Map<String, String> errorResponse = new HashMap<>();
            errorResponse.put("error", "Sorry, I'm having trouble processing your request. Please try again.");
            return ResponseEntity.internalServerError().body(errorResponse);
        }
    }

    @PostMapping("/recommend")
    public ResponseEntity<Map<String, String>> getRecommendation(@RequestBody Map<String, String> request) {
        String needs = request.get("needs");
        String budget = request.get("budget");
        String duration = request.get("duration");
        
        if (needs == null || needs.trim().isEmpty()) {
            Map<String, String> response = new HashMap<>();
            response.put("error", "Please describe your needs");
            return ResponseEntity.badRequest().body(response);
        }

        try {
            String recommendation = chatbotService.getVehicleRecommendation(
                needs, 
                budget != null ? budget : "flexible", 
                duration != null ? duration : "daily"
            );
            
            Map<String, String> result = new HashMap<>();
            result.put("recommendation", recommendation);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            Map<String, String> errorResponse = new HashMap<>();
            errorResponse.put("error", "Sorry, I couldn't generate a recommendation right now. Please try again.");
            return ResponseEntity.internalServerError().body(errorResponse);
        }
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "Chatbot service is running");
        return ResponseEntity.ok(response);
    }
}



