package com.example.Springproject;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Optional;

// @CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:9080")
public class BookingController {
    
    @Autowired
    private BookingRepository bookingRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private VehicleRepository vehicleRepository;

    // GET all bookings
    @GetMapping
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    // Health-check/test endpoint used by frontend before posting bookings
    @GetMapping("/test")
    public ResponseEntity<String> test() {
        return ResponseEntity.ok("Booking API is reachable");
    }

    // GET booking by ID
    @GetMapping("/{id}")
    public ResponseEntity<Booking> getBookingById(@PathVariable Long id) {
        Optional<Booking> booking = bookingRepository.findById(id);
        return booking.map(ResponseEntity::ok)
                     .orElse(ResponseEntity.notFound().build());
    }

    // POST create new booking - CAPTURES ALL DATA
    @PostMapping
    public ResponseEntity<?> createBooking(@RequestBody BookingRequest bookingRequest) {
        try {
            Booking booking = new Booking();
            
            // Set user if provided
            if (bookingRequest.getUserId() != null) {
                Optional<User> user = userRepository.findById(bookingRequest.getUserId());
                user.ifPresent(booking::setUser);
            }
            
            // Set vehicle by id or name fallback
            Optional<Vehicle> vehicle = Optional.empty();
            if (bookingRequest.getVehicleId() != null) {
                vehicle = vehicleRepository.findById(bookingRequest.getVehicleId());
            }
            if (!vehicle.isPresent() && bookingRequest.getVehicleName() != null) {
                vehicle = vehicleRepository.findByNameIgnoreCase(bookingRequest.getVehicleName());
            }
            if (!vehicle.isPresent()) {
                // As a last resort, auto-create a basic vehicle if name provided
                if (bookingRequest.getVehicleName() != null) {
                    Vehicle newVehicle = new Vehicle();
                    newVehicle.setName(bookingRequest.getVehicleName());
                    newVehicle.setType(bookingRequest.getVehicleType());
                    newVehicle.setCategory(bookingRequest.getVehicleCategory());
                    newVehicle.setImageUrl(bookingRequest.getVehicleImageUrl());
                    newVehicle.setAvailable(true);

                    newVehicle.setDailyRate(java.math.BigDecimal.valueOf(100));
                    vehicle = java.util.Optional.of(vehicleRepository.save(newVehicle));
                } else {
                    return ResponseEntity.badRequest().body("Vehicle not found");
                }
            }
            booking.setVehicle(vehicle.get());
            
            // Set ALL customer details from the request
            booking.setCustomerName(bookingRequest.getCustomerName());
            booking.setCustomerMobile(bookingRequest.getCustomerMobile());
            booking.setCustomerEmail(bookingRequest.getCustomerEmail());
            booking.setDeliveryAddress(bookingRequest.getDeliveryAddress());
            booking.setRentalDate(bookingRequest.getRentalDate());
            booking.setReturnDate(bookingRequest.getReturnDate());
            booking.setDurationType(bookingRequest.getDurationType());
            booking.setRentalDays(bookingRequest.getRentalDays());
            booking.setPaymentMethod(bookingRequest.getPaymentMethod());
            booking.setSpecialRequests(bookingRequest.getSpecialRequests());
            
            // Calculate total price based on duration type and rental days
            BigDecimal totalPrice = calculatePrice(vehicle.get(), bookingRequest.getDurationType(), bookingRequest.getRentalDays());
            booking.setTotalPrice(totalPrice);
            
            // Set status
            booking.setStatus("PENDING");
            
            Booking savedBooking = bookingRepository.save(booking);
            return ResponseEntity.ok(savedBooking);
            
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error creating booking: " + e.getMessage());
        }
    }

    // Helper method to calculate price
    private BigDecimal calculatePrice(Vehicle vehicle, String durationType, int rentalDays) {
        if (durationType == null) {
            return vehicle.getDailyRate().multiply(BigDecimal.valueOf(rentalDays));
        }
        
        BigDecimal basePrice;
        switch (durationType.toLowerCase()) {
            case "hourly":
                basePrice = vehicle.getHourlyRate();
                break;
            case "daily":
                basePrice = vehicle.getDailyRate();
                break;
            case "weekly":
                basePrice = vehicle.getWeeklyRate();
                break;
            default:
                basePrice = vehicle.getDailyRate();
        }
        
        return basePrice.multiply(BigDecimal.valueOf(rentalDays));
    }
   
    
    // Request DTO for booking creation - INCLUDES ALL FIELDS
    public static class BookingRequest {
        private Long userId;
        private Long vehicleId;
        private String vehicleName;
        private String vehicleType;
        private String vehicleImageUrl;
        private String vehicleCategory;
        private String customerName;
        private String customerMobile;
        private String customerEmail;
        private String deliveryAddress;
        private LocalDate rentalDate;
        private LocalDate returnDate;
        private String durationType;
        private int rentalDays = 1;
        private String paymentMethod;
        private String specialRequests;
        
        // Getters and Setters
        public Long getUserId() { return userId; }
        public void setUserId(Long userId) { this.userId = userId; }
        
        public Long getVehicleId() { return vehicleId; }
        public void setVehicleId(Long vehicleId) { this.vehicleId = vehicleId; }
        public String getVehicleName() { return vehicleName; }
        public void setVehicleName(String vehicleName) { this.vehicleName = vehicleName; }
        public String getVehicleType() { return vehicleType; }
        public void setVehicleType(String vehicleType) { this.vehicleType = vehicleType; }
        public String getVehicleImageUrl() { return vehicleImageUrl; }
        public void setVehicleImageUrl(String vehicleImageUrl) { this.vehicleImageUrl = vehicleImageUrl; }
        public String getVehicleCategory() { return vehicleCategory; }
        public void setVehicleCategory(String vehicleCategory) { this.vehicleCategory = vehicleCategory; }
        
        public String getCustomerName() { return customerName; }
        public void setCustomerName(String customerName) { this.customerName = customerName; }
        
        public String getCustomerMobile() { return customerMobile; }
        public void setCustomerMobile(String customerMobile) { this.customerMobile = customerMobile; }
        
        public String getCustomerEmail() { return customerEmail; }
        public void setCustomerEmail(String customerEmail) { this.customerEmail = customerEmail; }
        
        public String getDeliveryAddress() { return deliveryAddress; }
        public void setDeliveryAddress(String deliveryAddress) { this.deliveryAddress = deliveryAddress; }
        
        public LocalDate getRentalDate() { return rentalDate; }
        public void setRentalDate(LocalDate rentalDate) { this.rentalDate = rentalDate; }
        
        public LocalDate getReturnDate() { return returnDate; }
        public void setReturnDate(LocalDate returnDate) { this.returnDate = returnDate; }
        
        public String getDurationType() { return durationType; }
        public void setDurationType(String durationType) { this.durationType = durationType; }
        
        public int getRentalDays() { return rentalDays; }
        public void setRentalDays(int rentalDays) { this.rentalDays = rentalDays; }
        
        public String getPaymentMethod() { return paymentMethod; }
        public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }
        
        public String getSpecialRequests() { return specialRequests; }
        public void setSpecialRequests(String specialRequests) { this.specialRequests = specialRequests; }
    }
}