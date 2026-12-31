$(document).ready(function(){
    // Initialize Owl Carousel
    $('.product-carousel').owlCarousel({
        loop: true,
        margin: 20,
        nav: true,
        dots: false,
        autoplay: true,
        autoplayTimeout: 5000,
        autoplayHoverPause: true,
        navText: [
            "<i class='fas fa-chevron-left'></i>",
            "<i class='fas fa-chevron-right'></i>"
        ],
        responsive: {
            0: {
                items: 1
            },
            576: {
                items: 2
            },
            768: {
                items: 3
            },
            992: {
                items: 4
            }
        }
    });
});

// Simple countdown timer functionality

// Countdown Timer functionality
function updateOfferTimer() {
    let days = parseInt(document.querySelector('.timer-item:nth-child(1) .timer-count').textContent);
    let hours = parseInt(document.querySelector('.timer-item:nth-child(2) .timer-count').textContent);
    let minutes = parseInt(document.querySelector('.timer-item:nth-child(3) .timer-count').textContent);
    let seconds = parseInt(document.querySelector('.timer-item:nth-child(4) .timer-count').textContent);

    // Update timer every second
    seconds--;
    if (seconds < 0) {
        seconds = 59;
        minutes--;
        if (minutes < 0) {
            minutes = 59;
            hours--;
            if (hours < 0) {
                hours = 23;
                days--;
                if (days < 0) {
                    // Timer completed
                    days = 0;
                    hours = 0;
                    minutes = 0;
                    seconds = 0;
                    return; // Stop the timer
                }
            }
        }
    }

    // Update DOM elements with padded numbers
    document.querySelector('.timer-item:nth-child(1) .timer-count').textContent = 
        days.toString().padStart(2, '0');
    document.querySelector('.timer-item:nth-child(2) .timer-count').textContent = 
        hours.toString().padStart(2, '0');
    document.querySelector('.timer-item:nth-child(3) .timer-count').textContent = 
        minutes.toString().padStart(2, '0');
    document.querySelector('.timer-item:nth-child(4) .timer-count').textContent = 
        seconds.toString().padStart(2, '0');
}

// Start the timer when the document is ready
$(document).ready(function(){
    // Initialize Owl Carousel
    $('.product-carousel').owlCarousel({
        // ...existing carousel configuration...
    });

    // Start the countdown timer
    setInterval(updateOfferTimer, 1000); // Update every second
});

// login form validation
document.addEventListener('DOMContentLoaded', function() {
    const loginTab = document.getElementById('login-tab');
    const registerTab = document.getElementById('register-tab');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    
    // Switch to login form
    loginTab.addEventListener('click', function() {
        loginTab.classList.add('active');
        registerTab.classList.remove('active');
        loginForm.classList.add('active');
        registerForm.classList.remove('active');
    });
    
    // Switch to register form
    registerTab.addEventListener('click', function() {
        registerTab.classList.add('active');
        loginTab.classList.remove('active');
        registerForm.classList.add('active');
        loginForm.classList.remove('active');
    });
    
    // Form submission (prevent page reload for demo)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const formId = this.id;
            const formData = new FormData(this);
            
            // For demonstration purposes, just show the form data in the console
            console.log(`Form submitted: ${formId}`);
            for (let [key, value] of formData.entries()) {
                console.log(`${key}: ${value}`);
            }
            
            // You would typically send this data to a server using fetch or XMLHttpRequest
            alert(`${formId === 'login-form' ? 'Login' : 'Registration'} successful! (Demo only)`);
        });
    });
});