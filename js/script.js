/*
 * Main JavaScript for the MIT candidate portfolio website.
 *
 * Features:
 * - Dark/light mode toggle with persistent preference via localStorage.
 * - Animated counters that count up when scrolled into view using
 *   IntersectionObserver.
 * - Contact form submission handler that displays a confirmation message.
 */

/*
 * Core functionality to support interactivity across the portfolio site.
 *
 * This script handles dark/light mode toggling, mobile navigation
 * interactions, animated counters, typing effect for the hero roles,
 * modal pop‑ups for project details, and contact form feedback.
 */

// Wait until DOM is ready to attach handlers
document.addEventListener('DOMContentLoaded', function () {
  const body = document.body;
  const toggleBtn = document.getElementById('theme-toggle');
  const toggleIcon = document.getElementById('theme-icon');
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.querySelector('header nav');

  // Select all sections and navbar links
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

// Function to update active link
function scrollSpy() {
  let scrollPos = window.scrollY + 100; // Adjust 100 for navbar height

  sections.forEach(section => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute("id");

    if (scrollPos >= top && scrollPos < bottom) {
      navLinks.forEach(link => link.classList.remove("active"));
      const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
      if (activeLink) activeLink.classList.add("active");
    }
  });
}

// Listen to scroll event
window.addEventListener("scroll", scrollSpy);

// Initial call
scrollSpy();


  // Apply saved theme on load
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    if (toggleIcon) toggleIcon.textContent = '☀️';
  }

  // Toggle dark/light mode
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      body.classList.toggle('dark-mode');
      const isDark = body.classList.contains('dark-mode');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      if (toggleIcon) toggleIcon.textContent = isDark ? '☀️' : '🌙';
    });
  }

  // Mobile menu toggle handler
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
    // Close nav when any nav link is clicked (for single‑page navigation)
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', function () {
        // Only close the nav on small screens when the menu is open
        if (nav.classList.contains('open')) {
          nav.classList.remove('open');
        }
      });
    });
  }

  // Animated counters using IntersectionObserver
  const counters = document.querySelectorAll('.counter-number');
  let countersStarted = false;
  if (counters.length > 0) {
    const statsSection = document.querySelector('.stats');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersStarted) {
          counters.forEach(counter => animateCounter(counter));
          countersStarted = true;
          observer.disconnect();
        }
      });
    }, { threshold: 0.4 });
    if (statsSection) observer.observe(statsSection);
  }

  function animateCounter(counter) {
    const target = parseInt(counter.getAttribute('data-target'), 10);
    const duration = 2000;
    const startTime = performance.now();
    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const currentValue = Math.floor(progress * target);
      counter.textContent = currentValue;
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = target;
      }
    }
    requestAnimationFrame(update);
  }

  // Typing effect for hero roles
  const typingElement = document.getElementById('typing-text');
  if (typingElement) {
    const roles = [
      'AI & Robotics Enthusiast',
      'Innovator',
      'Researcher',
      'Founder of FT Innovation & Roktojoba Foundation',
      'Innovative Designer',
      'Mechanical Engineering Student',
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let typingForward = true;

    function typeRole() {
      const currentRole = roles[roleIndex];
      if (typingForward) {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === currentRole.length) {
          typingForward = false;
          setTimeout(typeRole, 1500);
          return;
        }
      } else {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          typingForward = true;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
      setTimeout(typeRole, typingForward ? 120 : 60);
    }
    typeRole();
  }

  // Modal functionality for project details
  const readMoreButtons = document.querySelectorAll('.read-more');
  const modals = document.querySelectorAll('.modal');
  readMoreButtons.forEach(btn => {
    btn.addEventListener('click', function () {
      const modalId = btn.getAttribute('data-modal-target');
      const modal = document.getElementById(modalId);
      if (modal) modal.style.display = 'flex';
    });
  });
  // Close modals when clicking on close buttons
  document.querySelectorAll('[data-close]').forEach(closeBtn => {
    closeBtn.addEventListener('click', function () {
      const modal = closeBtn.closest('.modal');
      if (modal) modal.style.display = 'none';
    });
  });
  // Close modal when clicking outside of modal content
  window.addEventListener('click', function (e) {
    if (e.target.classList.contains('modal')) {
      e.target.style.display = 'none';
    }
  });
});

// Contact form submission handler
function handleSubmit(event) {
  event.preventDefault();
  const responseEl = document.getElementById('form-response');
  if (responseEl) {
    responseEl.style.color = 'var(--accent-color)';
    responseEl.textContent = 'Thank you for reaching out! I will get back to you soon.';
    setTimeout(() => {
      responseEl.textContent = '';
    }, 5000);
  }
  // Reset the form fields
  event.target.reset();
  return false;
}

// Certificate Modal functionality
        const modal = document.getElementById("certificateModal");
        const modalImg = document.getElementById("certificateImage");
        const closeBtn = document.getElementsByClassName("close")[0];

        document.querySelectorAll('.certificate-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const certImage = this.getAttribute('src');
                modal.style.display = "block";
                modalImg.src = certImage;
            });
        });

        closeBtn.onclick = function() {
            modal.style.display = "none";
        }

        window.onclick = function(event) {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        }

        // Initialize particles.js
        particlesJS("particles-js", {
            "particles": {
                "number": {
                    "value": 80,
                    "density": {
                        "enable": true,
                        "value_area": 800
                    }
                },
                "color": {
                    "value": "#2E86AB"
                },
                "shape": {
                    "type": "circle",
                    "stroke": {
                        "width": 0,
                        "color": "#000000"
                    },
                    "polygon": {
                        "nb_sides": 5
                    }
                },
                "opacity": {
                    "value": 0.3,
                    "random": false,
                    "anim": {
                        "enable": false,
                        "speed": 1,
                        "opacity_min": 0.1,
                        "sync": false
                    }
                },
                "size": {
                    "value": 3,
                    "random": true,
                    "anim": {
                        "enable": false,
                        "speed": 40,
                        "size_min": 0.1,
                        "sync": false
                    }
                },
                "line_linked": {
                    "enable": true,
                    "distance": 150,
                    "color": "#2E86AB",
                    "opacity": 0.2,
                    "width": 1
                },
                "move": {
                    "enable": true,
                    "speed": 2,
                    "direction": "none",
                    "random": false,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false,
                    "attract": {
                        "enable": false,
                        "rotateX": 600,
                        "rotateY": 1200
                    }
                }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": {
                        "enable": true,
                        "mode": "grab"
                    },
                    "onclick": {
                        "enable": true,
                        "mode": "push"
                    },
                    "resize": true
                },
                "modes": {
                    "grab": {
                        "distance": 140,
                        "line_linked": {
                            "opacity": 1
                        }
                    },
                    "bubble": {
                        "distance": 400,
                        "size": 40,
                        "duration": 2,
                        "opacity": 8,
                        "speed": 3
                    },
                    "repulse": {
                        "distance": 200,
                        "duration": 0.4
                    },
                    "push": {
                        "particles_nb": 4
                    },
                    "remove": {
                        "particles_nb": 2
                    }
                }
            },
            "retina_detect": true
        });

        // Animate cards on scroll
        const animateOnScroll = () => {
            const cards = document.querySelectorAll('.internship-card');
            cards.forEach(card => {
                const cardPosition = card.getBoundingClientRect().top;
                const screenPosition = window.innerHeight / 1.3;
                
                if (cardPosition < screenPosition) {
                    card.style.opacity = '1';
                }
            });
        };

        // Set initial opacity to 0 for animation
        document.querySelectorAll('.internship-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transition = 'opacity 0.6s ease-out';
        });

        window.addEventListener('scroll', animateOnScroll);
        // Trigger once on load
        animateOnScroll();


        
const scrollDown = document.querySelector('.scroll-down');
scrollDown.addEventListener('click', () => {
  const nextSection = document.querySelector('#about'); // change to your next section ID
  nextSection.scrollIntoView({ behavior: 'smooth' });
});
        


// Toggle menu on mobile
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });