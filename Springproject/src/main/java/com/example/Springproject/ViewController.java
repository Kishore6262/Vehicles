package com.example.Springproject;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
@Controller
public class ViewController {
    @Autowired
    private UserRepository userRepository;
    @GetMapping("/view-users")
    public String viewUsers(Model model){
        List<User>users=userRepository.findAll();
        model.addAttribute("users",users);
        return "view-users";
    }
}
