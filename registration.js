// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    if (this.getAttribute('href').length > 1) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth'
        });
      }
    }
  });
});

// Optional: Add scroll effect to navbar
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});
// Scroll Reveal Animation
function handleScrollAnimations() {
  const elements = document.querySelectorAll('.animate-on-scroll');
  
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.85) {
      el.classList.add('visible');
    }
  });
}

// Add animate-on-scroll class to sections
document.addEventListener('DOMContentLoaded', () => {
  // Mission Section
  document.querySelector('.mission-box').classList.add('animate-on-scroll');
  
  // Speakers & Organizers Cards
  document.querySelectorAll('.card').forEach(card => {
    card.classList.add('animate-on-scroll');
  });

  // Register Section
  document.querySelector('.register-section').classList.add('animate-on-scroll');

  // Run animation on scroll
  window.addEventListener('scroll', handleScrollAnimations);
  
  // Initial check
  handleScrollAnimations();
});