document.addEventListener('DOMContentLoaded', () => {

    // Get all elements needed for the script
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const backToTopButton = document.getElementById('backToTop');
    const navLinksList = document.querySelectorAll('.nav-links li a');
    
    // --- THEME TOGGLE ELEMENTS ---
    const themeToggleButton = document.getElementById('themeToggle');
    const sunIcon = document.querySelector('.icon-sun');
    const moonIcon = document.querySelector('.icon-moon');
    const currentTheme = localStorage.getItem('theme');

    // 1. Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu (Hamburger) Toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // 3. Close Mobile Menu When a Link is Clicked
    navLinksList.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // 4. Back to Top Button
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    });

    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 5. Smooth Scroll for All Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    
    // --- 6. THEME TOGGLE SCRIPT ---
    
    // Function to set the theme (light or dark)
    function setTheme(theme) {
        if (theme === 'dark') {
            document.body.classList.add('dark-theme');
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'inline';
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.remove('dark-theme');
            sunIcon.style.display = 'inline';
            moonIcon.style.display = 'none';
            localStorage.setItem('theme', 'light');
        }
    }

    // Check for a saved theme in localStorage when the page loads
    if (currentTheme === 'dark') {
        setTheme('dark');
    } else {
        setTheme('light'); // Default to light mode
    }

    // Add the click event for the toggle button
    themeToggleButton.addEventListener('click', () => {
        // Check which theme is active and toggle to the other
        if (document.body.classList.contains('dark-theme')) {
            setTheme('light');
        } else {
            setTheme('dark');
        }
    });


    // --- 7. CONTACT FORM VALIDATION ---
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    // Input fields
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');

    // Error message elements
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const subjectError = document.getElementById('subjectError');
    const messageError = document.getElementById('messageError');

    // Simple Email Regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent default form submission
            
            if (validateForm()) {
                // On success
                formStatus.textContent = "Message sent successfully!";
                formStatus.className = 'success';
                
                // Reset form
                contactForm.reset();
                
                // Clear success message after 5 seconds
                setTimeout(() => {
                    formStatus.textContent = '';
                    formStatus.className = '';
                }, 5000);
                
            } else {
                // On failure
                formStatus.textContent = "Please correct the errors above.";
                formStatus.className = 'error';
                
                // Clear failure message after 5 seconds
                setTimeout(() => {
                    formStatus.textContent = '';
                    formStatus.className = '';
                }, 5000);
            }
        });
    }

    function validateForm() {
        let isValid = true;
        
        // Reset errors
        resetErrors();

        // 1. Validate Name
        if (name.value.trim() === '') {
            nameError.textContent = 'Name is required.';
            name.classList.add('error');
            isValid = false;
        }

        // 2. Validate Email
        if (email.value.trim() === '') {
            emailError.textContent = 'Email is required.';
            email.classList.add('error');
            isValid = false;
        } else if (!emailRegex.test(email.value.trim())) {
            emailError.textContent = 'Please enter a valid email address.';
            email.classList.add('error');
            isValid = false;
        }

        // 3. Validate Subject
        if (subject.value.trim() === '') {
            subjectError.textContent = 'Subject is required.';
            subject.classList.add('error');
            isValid = false;
        }

        // 4. Validate Message
        if (message.value.trim() === '') {
            messageError.textContent = 'Message is required.';
            message.classList.add('error');
            isValid = false;
        }
        
        return isValid;
    }

    function resetErrors() {
        // Clear all error messages
        nameError.textContent = '';
        emailError.textContent = '';
        subjectError.textContent = '';
        messageError.textContent = '';
        
        // Remove error classes from inputs
        name.classList.remove('error');
        email.classList.remove('error');
        subject.classList.remove('error');
        message.classList.remove('error');
        
        // Clear general form status
        if (formStatus) {
            formStatus.textContent = '';
            formStatus.className = '';
        }
    }

});