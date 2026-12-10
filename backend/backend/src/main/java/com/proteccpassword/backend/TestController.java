package com.proteccpassword.backend;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

// Marks this class as a REST controller.
// Spring will use it to handle HTTP requests.
@RestController
public class TestController {

    // Handles GET requests sent to /api/test
    @GetMapping("/api/test")
    public String testConnection() {
        return "ProteccPassword backend is running!";
    }
}
