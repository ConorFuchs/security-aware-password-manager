package com.proteccpassword.backend;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import java.util.Map;
import java.util.Optional;

@RestController

public class Login {
    private final UserRepo userRepo;
    private final PasswordEncoder passwordEncoder;

    //constructor
    public Login(UserRepo userRepo, PasswordEncoder passwordEncoder){
        this.userRepo= userRepo;
        this.passwordEncoder= passwordEncoder;
    }

    //handle login req
    @PostMapping ("/api/login")
    public ResponseEntity<?> login(
        @RequestBody LoginRequest request, HttpSession session){
            //check details given
            if(request.email()==null || request.password() == null ||
            request.email().isBlank() || request.password().isBlank()){
                return ResponseEntity.badRequest().body(Map.of("message", "Email and Password needed"));
            }

            //find account with email
            Optional<User> user = userRepo.findByEmail(request.email().trim());

            //check account exists and pass matches
            if(user.isEmpty() || !passwordEncoder.matches(request.password(),
            user.get().getpasswordHash())){
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of
                    ("message", "Invalid email or password"));
                
            }
            //store logged in users id insession
            session.setAttribute("userId", user.get().getId());


            return ResponseEntity.ok(Map.of("message", "Login successful",
            "email", user.get().getEmail()));

        }
        //details received from the form
        public record LoginRequest(String email, String password){

        }
    
}
