package com.example.Springproject;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface VehicleRepository extends JpaRepository<Vehicle, Long> {
    List<Vehicle> findByType(String type);
    List<Vehicle> findByCategory(String category);
    List<Vehicle> findByAvailable(boolean available);
    Optional<Vehicle> findByName(String name);
    Optional<Vehicle> findByNameIgnoreCase(String name);
}