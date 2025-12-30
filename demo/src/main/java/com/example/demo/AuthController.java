package com.example.demo;

import java.util.Map;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


@RestController
@RequestMapping("/auth")
@CrossOrigin
public class AuthController {
      @GetMapping("/google")
    public String googleLogin() {
        return "Google Login Successful";
    }

    @GetMapping("/facebook")
    public String facebookLogin() {
        return "Facebook Login Successful";
    }

    @PostMapping("/login")
public String login(@RequestBody Map<String,String> user){
    String username = user.get("username");
    String password = user.get("password");

    if(username.equals("admin") && password.equals("12345")){
        return "Login Successful";
    }
    return "Invalid Credentials";
}

}
