package com.example.Springproject;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;
@RestController
public class HmController{
    @Autowired
    private UserRepository userRepository;
    @PostMapping("/submit")
    public String handleForm(@ModelAttribute User u, Model model) {
        userRepository.save(u);
        model.addAttribute("user",u);
        return "success";
    } 
}


