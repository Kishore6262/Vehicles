// // document.addEventListener('DOMContentLoaded', function() {
// //     // Modal functionality
// //     const loginBtn = document.getElementById('login-btn');
// //     const signupBtn = document.getElementById('signup-btn');
// //     const loginModal = document.getElementById('login-modal');
// //     const signupModal = document.getElementById('signup-modal');
// //     const bookingModal = document.getElementById('booking-modal');
// //     const closeModals = document.querySelectorAll('.close-modal');

    
    
// //     // Vehicle data
// //     const vehicles = [
// //         {
// //             id: 1,
// //             name: 'Thunderbolt Electric',
// //             type: 'electric',
// //             image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=500&q=80',
// //             seats: 2,
// //             speed: '120 mph',
// //             price: '100/day'
// //         },
// //         {
// //             id: 2,
// //             name: 'Velocity Sport',
// //             type: 'sport',
// //             image: 'https://hips.hearstapps.com/hmg-prod/images/porsche-drive-experience-la-018-1638803943.jpg?crop=0.530xw:0.796xh;0.165xw,0.171xh&resize=1200:*',
// //             seats: 2,
// //             speed: '180 mph',
// //             price: '149/day'
// //         },
// //         {
// //             id: 3,
// //             name: 'Trailblazer Adventure',
// //             type: 'adventure',
// //             image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=500&q=80',
// //             seats: 4,
// //             speed: '110 mph',
// //             price: '129/day'
// //         },
// //         {
// //             id: 4,
// //             name: 'Elegance Luxury',
// //             type: 'luxury',
// //             image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=500&q=80',
// //             seats: 4,
// //             speed: '155 mph',
// //             price: '199/day'
// //         },
// //         {
// //             id: 5,
// //             name: 'Eco Commuter',
// //             type: 'electric',
// //             image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=500&q=80',
// //             seats: 2,
// //             speed: '80 mph',
// //             price: '79/day'
// //         },
// //         {
// //             id: 6,
// //             name: 'Urban Cruiser',
// //             type: 'electric',
// //             image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=500&q=80',
// //             seats: 1,
// //             speed: '45 mph',
// //             price: '49/day'
// //         }
// //     ];
    
// //     // Current selected vehicle
  
    
// //     // Vehicle filtering
// //     const filterButtons = document.querySelectorAll('.filter-btn');
// //     const vehicleContainer = document.getElementById('vehicle-container');
    
// //     // Load all vehicles initially
// //     displayVehicles(vehicles);
    
// //     filterButtons.forEach(button => {
// //         button.addEventListener('click', () => {
// //             // Update active button
// //             filterButtons.forEach(btn => btn.classList.remove('active'));
// //             button.classList.add('active');
            
// //             const filter = button.dataset.filter;
// //             let filteredVehicles;
            
// //             if (filter === 'all') {
// //                 filteredVehicles = vehicles;
// //             } else {
// //                 filteredVehicles = vehicles.filter(vehicle => vehicle.type === filter);
// //             }
            
// //             displayVehicles(filteredVehicles);
// //         });
// //     });
    
// //     // Display vehicles function
// //     function displayVehicles(vehiclesToDisplay) {
// //         vehicleContainer.innerHTML = '';
        
// //         if (vehiclesToDisplay.length === 0) {
// //             vehicleContainer.innerHTML = '<p class="no-vehicles">No vehicles found in this category.</p>';
// //             return;
// //         }
        
// //         vehiclesToDisplay.forEach(vehicle => {
// //             const vehicleCard = document.createElement('div');
// //             vehicleCard.className = 'vehicle-card';
// //             vehicleCard.innerHTML = `
// //                 <div class="vehicle-image">
// //                     <img src="${vehicle.image}" alt="${vehicle.name}" loading="lazy">
// //                 </div>
// //                 <div class="vehicle-info">
// //                     <h3>${vehicle.name}</h3>
// //                     <div class="vehicle-details">
// //                         <p><strong>Seats:</strong> ${vehicle.seats}</p>
// //                         <p><strong>Top Speed:</strong> ${vehicle.speed}</p>
// //                         <p><strong>Price:</strong> ${vehicle.price}</p>
// //                     </div>
// //                     <button class="rent-btn" data-id="${vehicle.id}">Rent Now</button>
// //                 </div>
// //             `;
// //             vehicleContainer.appendChild(vehicleCard);
// //         });
        
// //         // Add event listeners to rent buttons
// //         document.querySelectorAll('.rent-btn').forEach(btn => {
// //             btn.addEventListener('click', function() {
// //                 const vehicleId = parseInt(this.getAttribute('data-id'));
// //                 selectedVehicle = vehicles.find(v => v.id === vehicleId);
// //                 showBookingModal(selectedVehicle);
// //             });
// //         });
// //     }
    
// //     // Show booking modal with vehicle details
// //     function showBookingModal(vehicle) {
// //         const bookingContent = document.getElementById('booking-content');
// //         bookingContent.innerHTML = `
// //             <h2>Book ${vehicle.name}</h2>
// //             <div class="booking-details">
// //                 <img src="${vehicle.image}" alt="${vehicle.name}">
// //                 <div class="vehicle-specs">
// //                     <p><strong>Price:</strong> ${vehicle.price}</p>
// //                     <p><strong>Seats:</strong> ${vehicle.seats}</p>
// //                     <p><strong>Top Speed:</strong> ${vehicle.speed}</p>
// //                 </div>
// //             </div>
// //             <form id="booking-form">
// //                 <div class="form-group">
// //                     <label for="booking-name">Full Name</label>
// //                     <input type="text" id="booking-name" required>
// //                 </div>
// //                 <div class="form-group">
// //                     <label for="booking-phone">Phone Number</label>
// //                     <input type="tel" id="booking-phone" required>
// //                 </div>
// //                 <div class="form-group">
// //                     <label for="booking-address">Delivery Address</label>
// //                     <input type="text" id="booking-address" required>
// //                 </div>
// //                 <div class="form-group">
// //                     <label for="booking-date">Rental Date</label>
// //                     <input type="date" id="booking-date" required>
// //                 </div>
// //                 <button type="submit" class="submit-btn">Confirm Booking</button>
// //             </form>
// //         `;
        
// //         document.getElementById('booking-form').addEventListener('submit', function(e) {
// //             e.preventDefault();
// //             const name = document.getElementById('booking-name').value;
// //             const phone = document.getElementById('booking-phone').value;
// //             const address = document.getElementById('booking-address').value;
// //             const date = document.getElementById('booking-date').value;
// //             console.log('name:' + name);
// //                 console.log('phone:' + phone);
// //                     console.log('address:' + address);
// //                         console.log('date:' + date);
            
// //             alert(`Your ${selectedVehicle.name} has been booked successfully!\n\nDetails:\nName: ${name}\nPhone: ${phone}\nAddress: ${address}\nDate: ${date}\nPrice: ${selectedVehicle.price}`);
// //             bookingModal.style.display = 'none';
// //             document.body.style.overflow = 'auto';
// //         });
        
// //         bookingModal.style.display = 'flex';
// //         document.body.style.overflow = 'hidden';
// //     }
    
// // });

// // //login

// // document.getElementById('loginForm').addEventListener('submit', function(event) {
// //     event.preventDefault();
    
// //     // Reset error messages
// //     document.getElementById('emailError').textContent = '';
// //     document.getElementById('passwordError').textContent = '';
    
// //     // Get form values
// //     const email = document.getElementById('email').value.trim();
// //     const password = document.getElementById('password').value;
// //     const rememberMe = document.getElementById('remember').checked;
    
// //     // Validate email
// //     if (!email) {
// //         document.getElementById('emailError').textContent = 'Email is required';
// //         return;
// //     } else if (!isValidEmail(email)) {
// //         document.getElementById('emailError').textContent = 'Please enter a valid email address';
// //         return;
// //     }
    
// //     // Validate password
// //     if (!password) {
// //         document.getElementById('passwordError').textContent = 'Password is required';
// //         return;
// //     } else if (password.length < 5) {
// //         document.getElementById('passwordError').textContent = 'Password must be at least 5 characters';
// //         return;
// //     }
// //    // Replace this section in your script.js:
// //     // If validation passes, proceed with login
// //     console.log('Login attempt with:', { email, password, rememberMe });
    
// //     // Here you would typically send the data to your server
// //     // For demo purposes, we'll just show an alert
// //     alert('Login successful! (This is a demo)');
    
// //     // Reset form
// //     this.reset();

// // // With this:
// //     // If validation passes, proceed with login
// //     console.log('Login attempt with:', { email, password, rememberMe });
    
// //     // Redirect to home page
// //     window.location.href = "index.html"; // Change "home.html" to your actual home page URL
// // });

// // function isValidEmail(email) {
// //     // Basic email validation regex
// //     const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// //     return re.test(email);
// // }

// // // Optional: Add input event listeners for real-time validation
// // document.getElementById('email').addEventListener('input', function() {
// //     document.getElementById('emailError').textContent = '';
// // });

// // document.getElementById('password').addEventListener('input', function() {
// //     document.getElementById('passwordError').textContent = '';
// // });

// // //siginup


// document.addEventListener('DOMContentLoaded', function() {
//     // Modal functionality
//     const loginBtn = document.getElementById('login-btn');
//     const signupBtn = document.getElementById('signup-btn');
//     const loginModal = document.getElementById('login-modal');
//     const signupModal = document.getElementById('signup-modal');
//     const bookingModal = document.getElementById('booking-modal');
//     const closeModals = document.querySelectorAll('.close-modal');
    
//     let selectedVehicle = null; // Add this line to declare selectedVehicle
    
//     // Close modals when clicking on X
//     closeModals.forEach(close => {
//         close.addEventListener('click', () => {
//             loginModal.style.display = 'none';
//             signupModal.style.display = 'none';
//             bookingModal.style.display = 'none';
//             document.body.style.overflow = 'auto';
//         });
//     });
    
//     // Close modals when clicking outside
//     window.addEventListener('click', (e) => {
//         if (e.target === loginModal) loginModal.style.display = 'none';
//         if (e.target === signupModal) signupModal.style.display = 'none';
//         if (e.target === bookingModal) bookingModal.style.display = 'none';
//         document.body.style.overflow = 'auto';
//     });
    
//     // Vehicle data
//     const vehicles = [
//         {
//             id: 1,
//             name: 'Thunderbolt Electric',
//             type: 'electric',
//             image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=500&q=80',
//             seats: 2,
//             speed: '120 mph',
//             price: '100/day'
//         },
//         {
//             id: 2,
//             name: 'Velocity Sport',
//             type: 'sport',
//             image: 'https://hips.hearstapps.com/hmg-prod/images/porsche-drive-experience-la-018-1638803943.jpg?crop=0.530xw:0.796xh;0.165xw,0.171xh&resize=1200:*',
//             seats: 2,
//             speed: '180 mph',
//             price: '149/day'
//         },
//         {
//             id: 3,
//             name: 'Trailblazer Adventure',
//             type: 'adventure',
//             image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=500&q=80',
//             seats: 4,
//             speed: '110 mph',
//             price: '129/day'
//         },
//         {
//             id: 4,
//             name: 'Elegance Luxury',
//             type: 'luxury',
//             image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=500&q=80',
//             seats: 4,
//             speed: '155 mph',
//             price: '199/day'
//         },
//         {
//             id: 5,
//             name: 'Eco Commuter',
//             type: 'electric',
//             image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=500&q=80',
//             seats: 2,
//             speed: '80 mph',
//             price: '79/day'
//         },
//         {
//             id: 6,
//             name: 'Urban Cruiser',
//             type: 'electric',
//             image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&h=500&q=80',
//             seats: 1,
//             speed: '45 mph',
//             price: '49/day'
//         }
//     ];
    
//     // Vehicle filtering
//     const filterButtons = document.querySelectorAll('.filter-btn');
//     const vehicleContainer = document.getElementById('vehicle-container');
    
//     // Load all vehicles initially
//     displayVehicles(vehicles);
    
//     filterButtons.forEach(button => {
//         button.addEventListener('click', () => {
//             // Update active button
//             filterButtons.forEach(btn => btn.classList.remove('active'));
//             button.classList.add('active');
            
//             const filter = button.dataset.filter;
//             let filteredVehicles;
            
//             if (filter === 'all') {
//                 filteredVehicles = vehicles;
//             } else {
//                 filteredVehicles = vehicles.filter(vehicle => vehicle.type === filter);
//             }
            
//             displayVehicles(filteredVehicles);
//         });
//     });
    
//     // Display vehicles function
//     function displayVehicles(vehiclesToDisplay) {
//         vehicleContainer.innerHTML = '';
        
//         if (vehiclesToDisplay.length === 0) {
//             vehicleContainer.innerHTML = '<p class="no-vehicles">No vehicles found in this category.</p>';
//             return;
//         }
        
//         vehiclesToDisplay.forEach(vehicle => {
//             const vehicleCard = document.createElement('div');
//             vehicleCard.className = 'vehicle-card';
//             vehicleCard.innerHTML = `
//                 <div class="vehicle-image">
//                     <img src="${vehicle.image}" alt="${vehicle.name}" loading="lazy">
//                 </div>
//                 <div class="vehicle-info">
//                     <h3>${vehicle.name}</h3>
//                     <div class="vehicle-details">
//                         <p><strong>Seats:</strong> ${vehicle.seats}</p>
//                         <p><strong>Top Speed:</strong> ${vehicle.speed}</p>
//                         <p><strong>Price:</strong> ${vehicle.price}</p>
//                     </div>
//                     <button class="rent-btn" data-id="${vehicle.id}">Rent Now</button>
//                 </div>
//             `;
//             vehicleContainer.appendChild(vehicleCard);
//         });
        
//         // Add event listeners to rent buttons
//         document.querySelectorAll('.rent-btn').forEach(btn => {
//             btn.addEventListener('click', function() {
//                 const vehicleId = parseInt(this.getAttribute('data-id'));
//                 selectedVehicle = vehicles.find(v => v.id === vehicleId);
//                 showBookingModal(selectedVehicle);
//             });
//         });
//     }
    
//     // Show booking modal with vehicle details
//     // In your script.js, update the showBookingModal function:
// function showBookingModal(vehicle) {
//     const bookingContent = document.getElementById('booking-content');
//     const template = document.getElementById('booking-template').innerHTML;
    
//     // Replace placeholders with vehicle data
//     const html = template
//         .replace('{{vehicleName}}', vehicle.name)
//         .replace('{{vehicleImage}}', vehicle.image)
//         .replace('{{vehiclePrice}}', vehicle.price)
//         .replace('{{vehicleSeats}}', vehicle.seats)
//         .replace('{{vehicleSpeed}}', vehicle.speed);
    
//     bookingContent.innerHTML = html;
    
//     // Set minimum date to today
//     const today = new Date().toISOString().split('T')[0];
//     document.getElementById('booking-date').setAttribute('min', today);
    
//     document.getElementById('booking-form').addEventListener('submit', function(e) {
//         e.preventDefault();
        
//         // Capture ALL form data
//         const formData = {
//             customerName: document.getElementById('booking-name').value,
//             customerMobile: document.getElementById('booking-mobile').value,
//             customerEmail: document.getElementById('booking-email').value,
//             deliveryAddress: document.getElementById('booking-address').value,
//             rentalDate: document.getElementById('booking-date').value,
//             rentalDays: parseInt(document.getElementById('booking-days').value),
//             durationType: document.getElementById('booking-duration').value,
//             paymentMethod: document.getElementById('booking-payment').value,
//             specialRequests: document.getElementById('booking-requests').value,
//             vehicleId: vehicle.id
//         };
        
//         // Get user ID if logged in
//         const userData = JSON.parse(localStorage.getItem('user') || '{}');
//         if (userData.id) {
//             formData.userId = userData.id;
//         }
        
//         console.log('Sending booking data:', formData);
        
//         // Send booking data to backend API
//         fetch('http://localhost:9080/api/bookings', {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Authorization': `Bearer ${localStorage.getItem('authToken') || ''}`
//             },
//             body: JSON.stringify(formData)
//         })
//         .then(response => {
//             if (!response.ok) {
//                 return response.text().then(text => { throw new Error(text) });
//             }
//             return response.json();
//         })
//         .then(booking => {
//             console.log('Booking created successfully:', booking);
//             alert(`Your ${vehicle.name} has been booked successfully!\n\nBooking ID: ${booking.id}\nTotal Price: ₹${booking.totalPrice}`);
            
//             bookingModal.style.display = 'none';
//             document.body.style.overflow = 'auto';
//         })
//         .catch(error => {
//             console.error('Error creating booking:', error);
//             alert('Booking failed. Please try again. Error: ' + error.message);
//         });
//     });
    
//     bookingModal.style.display = 'flex';
//     document.body.style.overflow = 'hidden';
// }
    
//     // Login form handling
//     const loginForm = document.getElementById('login-form');
//     if (loginForm) {
//         loginForm.addEventListener('submit', function(event) {
//             event.preventDefault();
            
//             // Get form values
//             const email = document.getElementById('login-email').value.trim();
//             const password = document.getElementById('login-password').value;
            
//             // Basic validation
//             if (!email || !password) {
//                 alert('Please fill in all fields');
//                 return;
//             }
            
//             // Send login request to backend
//             fetch('/api/auth/signin', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({ email, password })
//             })
//             .then(response => response.json())
//             .then(data => {
//                 if (data.token) {
//                     // Store the token and redirect
//                     localStorage.setItem('authToken', data.token);
//                     localStorage.setItem('user', JSON.stringify(data));
//                     alert('Login successful!');
//                     window.location.href = 'index.html';
//                 } else {
//                     alert('Login failed: ' + (data.message || 'Unknown error'));
//                 }
//             })
//             .catch(error => {
//                 console.error('Error:', error);
//                 alert('Login failed. Please try again.');
//             });
//         });
//     }
    
//     // Signup form handling
//     const signupForm = document.getElementById('signup-form');
//     if (signupForm) {
//         signupForm.addEventListener('submit', function(event) {
//             event.preventDefault();
            
//             // Get form values
//             const name = document.getElementById('signup-name').value.trim();
//             const email = document.getElementById('signup-email').value.trim();
//             const password = document.getElementById('signup-password').value;
//             const confirmPassword = document.getElementById('signup-confirm-password').value;
            
//             // Basic validation
//             if (!name || !email || !password || !confirmPassword) {
//                 alert('Please fill in all fields');
//                 return;
//             }
            
//             if (password !== confirmPassword) {
//                 alert('Passwords do not match');
//                 return;
//             }
            
//             // Send signup request to backend
//             fetch('/api/auth/signup', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({ 
//                     name, 
//                     email, 
//                     password,
//                     role: ["user"] 
//                 })
//             })
//             .then(response => response.json())
//             .then(data => {
//                 if (data.message) {
//                     alert('Signup successful! Please login.');
//                     window.location.href = 'login.html';
//                 } else {
//                     alert('Signup failed: ' + (data.message || 'Unknown error'));
//                 }
//             })
//             .catch(error => {
//                 console.error('Error:', error);
//                 alert('Signup failed. Please try again.');
//             });
//         });
//     }
// });

// // Function to check if user is logged in
// function checkAuth() {
//     const token = localStorage.getItem('authToken');
//     if (!token) {
//         // Redirect to login if not authenticated
//         window.location.href = 'login.html';
//         return false;
//     }
//     return true;
// }

// // Function to get auth headers for API requests
// function getAuthHeaders() {
//     const token = localStorage.getItem('authToken');
//     return {
//         'Content-Type': 'application/json',
//         'Authorization': `Bearer ${token}`
//     };
// }