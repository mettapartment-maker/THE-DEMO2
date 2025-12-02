// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
    
    // Smooth scrolling for anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                navLinks.classList.remove('active');
            }
        });
    });
    
    // Add scroll effect for header
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        }
    });
    
    // Add placeholder images if they don't exist
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (!img.src || img.src.includes('images/')) {
            img.addEventListener('error', function() {
                // Create a placeholder using placehold.co
                this.src = `https://placehold.co/600x400/3498db/white?text=${encodeURIComponent(this.alt)}`;
                this.alt = this.alt || 'Placeholder Image';
            });
            
            // If image hasn't loaded yet, trigger error to show placeholder
            if (!img.complete) {
                img.src = img.src; // This will trigger the error handler if needed
            }
        }
    });
});