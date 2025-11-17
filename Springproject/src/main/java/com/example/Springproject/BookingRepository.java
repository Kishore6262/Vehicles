package com.example.Springproject;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    // These should work if your Booking entity has a User field
    List<Booking> findByUser(User user);
    List<Booking> findByUserId(Long userId);
    
    // Only include this if you really need it and the field type matches
    Boolean existsByUserId(Long userId);
}