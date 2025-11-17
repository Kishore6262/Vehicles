package com.example.Springproject.service;

import com.theokanning.openai.completion.chat.ChatCompletionRequest;
import com.theokanning.openai.completion.chat.ChatMessage;
import com.theokanning.openai.completion.chat.ChatMessageRole;
import com.theokanning.openai.service.OpenAiService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.ArrayList;
import java.util.List;

@Service
public class ChatbotService {

    @Value("${openai.api.key:your-openai-api-key}")
    private String openaiApiKey;

    private OpenAiService getOpenAiService() {
        return new OpenAiService(openaiApiKey, Duration.ofSeconds(30));
    }

    public String getChatResponse(String userMessage, String sessionId) {
        // Check if API key is configured
        if (openaiApiKey == null || openaiApiKey.equals("your-openai-api-key-here") || openaiApiKey.trim().isEmpty()) {
            return getFallbackResponse(userMessage);
        }
        
        try {
            OpenAiService service = getOpenAiService();
            
            // Create system prompt with vehicle rental context
            String systemPrompt = createSystemPrompt();
            
            List<ChatMessage> messages = new ArrayList<>();
            messages.add(new ChatMessage(ChatMessageRole.SYSTEM.value(), systemPrompt));
            messages.add(new ChatMessage(ChatMessageRole.USER.value(), userMessage));

            ChatCompletionRequest chatRequest = ChatCompletionRequest.builder()
                    .model("gpt-4")  // You can change this to gpt-4, gpt-3.5-turbo-16k, etc.
                    .messages(messages)
                    .maxTokens(500)
                    .temperature(0.7)
                    .build();

            return service.createChatCompletion(chatRequest)
                    .getChoices()
                    .get(0)
                    .getMessage()
                    .getContent();
                    
        } catch (Exception e) {
            System.err.println("OpenAI API Error: " + e.getMessage());
            return getFallbackResponse(userMessage);
        }
    }
    
    private String getFallbackResponse(String userMessage) {
        String message = userMessage.toLowerCase();
        
        if (message.contains("price") || message.contains("cost") || message.contains("rate")) {
            return "Our pricing is very competitive! 🚗 Bikes: ₹50-100/hour, ₹100-350/day. Cars: ₹300-500/hour, ₹350-2000/day. Would you like to see our full pricing or book a specific vehicle?";
        }
        
        if (message.contains("electric") || message.contains("eco")) {
            return "Great choice! We have several electric options: Thunderbolt Electric, Eco Commuter, and Urban Cruiser. They're perfect for city commuting and environmentally friendly. Would you like to book one?";
        }
        
        if (message.contains("car") || message.contains("vehicle")) {
            return "We have a great selection of cars! From sport cars like Velocity Sport to luxury sedans like Elegance Luxury. What type of trip are you planning? I can recommend the perfect vehicle!";
        }
        
        if (message.contains("book") || message.contains("rent")) {
            return "To book a vehicle, simply click the 'Rent Now' button on any vehicle card, fill out the booking form, and we'll handle the rest! We offer delivery to your location. Need help with anything specific?";
        }
        
        if (message.contains("help") || message.contains("support")) {
            return "I'm here to help! I can assist with vehicle recommendations, pricing information, booking process, and answer any questions about our services. What would you like to know?";
        }
        
        return "Thanks for your message! I'm here to help with vehicle rentals, pricing, and bookings. You can ask me about our electric bikes, cars, pricing, or how to book a vehicle. What can I help you with today?";
    }

    private String createSystemPrompt() {
        StringBuilder prompt = new StringBuilder();
        prompt.append("You are an AI assistant for SKV Agency, a vehicle rental service specializing in two-wheelers and four-wheelers. ");
        prompt.append("Your role is to help customers with vehicle rentals, bookings, and general inquiries. ");
        prompt.append("\n\n");
        prompt.append("Available vehicle types: Electric, Sport, Adventure, Luxury (both bikes and cars)");
        prompt.append("\n\n");
        prompt.append("Pricing information:");
        prompt.append("\n- Bikes: ₹50-100/hour, ₹100-350/day, ₹350-1000/week");
        prompt.append("\n- Cars: ₹300-500/hour, ₹350-2000/day, ₹1000-5000/week");
        prompt.append("\n\n");
        prompt.append("Services offered:");
        prompt.append("\n- Vehicle rental (hourly, daily, weekly)");
        prompt.append("\n- Delivery to customer location");
        prompt.append("\n- 24/7 roadside assistance");
        prompt.append("\n- Multiple payment options (Cash, Card, UPI)");
        prompt.append("\n\n");
        prompt.append("Guidelines:");
        prompt.append("\n- Be friendly, helpful, and professional");
        prompt.append("\n- Provide accurate information about vehicles and pricing");
        prompt.append("\n- Help customers choose the right vehicle for their needs");
        prompt.append("\n- If asked about specific bookings, direct them to use the booking form");
        prompt.append("\n- If you don't know something, admit it and suggest contacting support");
        prompt.append("\n- Keep responses concise but informative");
        prompt.append("\n- Always end with asking if they need help with anything else");
        
        return prompt.toString();
    }

    public String getVehicleRecommendation(String userNeeds, String budget, String duration) {
        // Simple recommendation logic without API dependency
        String needs = userNeeds.toLowerCase();
        String budgetStr = budget != null ? budget.toLowerCase() : "";
        String durationStr = duration != null ? duration.toLowerCase() : "";
        
        if (needs.contains("city") || needs.contains("commute") || needs.contains("urban")) {
            if (budgetStr.contains("low") || budgetStr.contains("cheap")) {
                return "For city commuting on a budget, I recommend our Eco Commuter electric bike! It's ₹40/day, eco-friendly, and perfect for urban travel. Great value for money!";
            } else {
                return "For city commuting, I recommend the Thunderbolt Electric bike! It's ₹100/day, fast, and perfect for city streets. Or if you prefer a car, try our Urban Cruiser!";
            }
        }
        
        if (needs.contains("adventure") || needs.contains("off-road") || needs.contains("mountain")) {
            return "For adventure trips, I recommend our Trailblazer Adventure bike! It's designed for off-road adventures and can handle any terrain. Perfect for exploring!";
        }
        
        if (needs.contains("luxury") || needs.contains("comfort") || needs.contains("premium")) {
            return "For luxury and comfort, I recommend our Elegance Luxury car! It's ₹350/day and perfect for special occasions or comfortable long drives.";
        }
        
        if (needs.contains("sport") || needs.contains("fast") || needs.contains("performance")) {
            return "For sport and performance, I recommend our Velocity Sport car! It's a high-performance sports car perfect for those who love speed and style.";
        }
        
        return "Based on your needs, I'd recommend starting with our daily rental options. Electric bikes are great for short trips, while cars are perfect for longer journeys. What type of trip are you planning?";
    }
}
