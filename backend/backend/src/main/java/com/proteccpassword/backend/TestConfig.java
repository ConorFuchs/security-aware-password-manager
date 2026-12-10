package com.proteccpassword.backend;
//temp file for the prototype gonna remove later, will create a test user
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;


@Configuration 
public class TestConfig {
    @Bean 
    public CommandLineRunner createTestUser(
        UserRepo userRepo,
        PasswordEncoder passwordEncoder){
            return args -> {
            //create account if it doesnt exist
            if(userRepo.findByEmail("test@ppexample.com").isEmpty()){
                User user = new User();
                user.setEmail("test@ppexample.com");

                //hash pass
                user.setpasswordHash(passwordEncoder.encode("pass123"));

                userRepo.save(user);
                System.out.println("Test account made");
            

            }
        };
     }
}
