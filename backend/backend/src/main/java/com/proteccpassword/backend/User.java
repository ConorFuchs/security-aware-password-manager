package com.proteccpassword.backend;
import jakarta.persistence.*;

import java.time.LocalDateTime;
@Entity 

@Table(name="users")

public class User {
    //users identifier
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    //email
    @Column(nullable = false, unique = true)
    private String email;

    //stored hashed pass
    @Column(name ="password_hash", nullable = false)
    private String passwordHash;

    //track account creation time
    @Column(name = "created_at", nullable =false)
    private LocalDateTime createdAt;

    //auto set date before saving
    @PrePersist 
    protected void onCreate(){
        createdAt = LocalDateTime.now();
    }

    //empty constructor
    public User(){

    }

    //getters & setters
    public Long getId() {
        return id;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }


    public String getpasswordHash() {
        return passwordHash;
    }

    public void setpasswordHash(String passwordHash) {
        this.passwordHash = passwordHash;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
