package com.proteccpassword.backend;
//import spring
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

//provide the db operations for users
public interface UserRepo extends JpaRepository<User, Long>{
    //finds users with email
    Optional<User> findByEmail(String email);
}
