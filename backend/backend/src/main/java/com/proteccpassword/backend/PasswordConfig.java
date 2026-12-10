package com.proteccpassword.backend;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.argon2.Argon2PasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration 
public class PasswordConfig {
    //create pass encoder
    @Bean 
    public PasswordEncoder passwordEncoder(){
        //argon2id to hash passwords
        return Argon2PasswordEncoder.defaultsForSpringSecurity_v5_8();
    }
}
