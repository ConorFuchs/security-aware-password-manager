package com.proteccpassword.backend;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;
import java.util.List;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {
                http
                //allow frontend reqs
                .cors(Customizer.withDefaults())

                //temp config for now NEEED TO FIX
                .csrf(csrf -> csrf.disable())

                //login controller handling 
                .authorizeHttpRequests(auth -> auth.anyRequest().permitAll())
                
                //disable springs default logins mechs
                .formLogin(form -> form.disable())
                .httpBasic(basic -> basic.disable());



        return http.build();


    }

    @Bean 
    public CorsConfigurationSource corsConfigurationSource(){
        CorsConfiguration config = new CorsConfiguration();

        //frontend addy
        config.setAllowedOrigins(List.of("http://localhost:5173"));

        //allow cookies to be sent
        config.setAllowCredentials(true);
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));

        config.setAllowedHeaders(List.of("*"));
        UrlBasedCorsConfigurationSource source = 
        new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", config);
        return source;

    
    }


}