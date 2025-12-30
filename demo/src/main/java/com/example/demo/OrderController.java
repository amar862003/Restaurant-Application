package com.example.demo;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/order")
@CrossOrigin

public class OrderController {
    @PostMapping("/place")
    public String placeOrder() {
        return "Order Placed Successfully";
    }

    @GetMapping("/status")
    public String getStatus() {
        return "Order Out for Delivery";
    }
}
