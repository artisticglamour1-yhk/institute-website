function goToCourses() {
  document.getElementById("courses").scrollIntoView({ behavior: "smooth" });
}

document.addEventListener("DOMContentLoaded", function () {
  // Hide loading
  const loading = document.getElementById('loading');
  if (loading) {
    setTimeout(() => {
      loading.style.display = 'none';
    }, 1000);
  }
  const form = document.querySelector(".register-form");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      alert("Your registration has been submitted successfully.");
      form.reset();
    });
  }

  // Course search functionality
  const searchInput = document.getElementById("course-search");
  const coursesContainer = document.getElementById("courses-container");

  if (searchInput && coursesContainer) {
    searchInput.addEventListener("input", function () {
      const query = searchInput.value.toLowerCase();
      const courses = coursesContainer.querySelectorAll(".course");

      courses.forEach(course => {
        const title = course.querySelector("h3").textContent.toLowerCase();
        if (title.includes(query)) {
          course.style.display = "block";
        } else {
          course.style.display = "none";
        }
      });
    });
  }

  // Dark mode toggle
  const toggleButton = document.getElementById("dark-mode-toggle");
  if (toggleButton) {
    toggleButton.addEventListener("click", function () {
      document.body.classList.toggle("dark-mode");
      toggleButton.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
    });
  }

  // Register service worker for PWA
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => console.log('SW registered'))
      .catch(error => console.log('SW registration failed'));
  }

  // FAQ accordion
  const faqItems = document.querySelectorAll('.faq-item h3');
  faqItems.forEach(item => {
    item.addEventListener('click', () => {
      const p = item.nextElementSibling;
      p.style.display = p.style.display === 'block' ? 'none' : 'block';
    });
  });

  // Testimonials carousel
  let currentTestimonial = 0;
  const testimonials = document.querySelectorAll('.testimonial');
  if (testimonials.length > 0) {
    setInterval(() => {
      testimonials[currentTestimonial].classList.remove('active');
      currentTestimonial = (currentTestimonial + 1) % testimonials.length;
      testimonials[currentTestimonial].classList.add('active');
    }, 5000);
  }

  // Scroll to top
  const scrollButton = document.getElementById('scroll-to-top');
  if (scrollButton) {
    window.addEventListener('scroll', () => {
      scrollButton.style.display = window.scrollY > 200 ? 'block' : 'none';
    });
    scrollButton.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Course modal
  const modal = document.getElementById('course-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-description');
  const closeBtn = document.querySelector('.close');

  document.querySelectorAll('.view-details').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const course = e.target.parentElement;
      modalTitle.textContent = course.querySelector('h3').textContent;
      modalDesc.textContent = course.querySelector('p').textContent;
      modal.style.display = 'flex';
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.style.display = 'none';
    });
  }

  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });

  // Gallery lightbox
  const galleryImages = document.querySelectorAll('.gallery-item img');
  const lightbox = document.createElement('div');
  lightbox.id = 'lightbox';
  lightbox.style.cssText = 'display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); z-index: 2000; justify-content: center; align-items: center;';
  document.body.appendChild(lightbox);

  const lightboxImg = document.createElement('img');
  lightboxImg.style.cssText = 'max-width: 90%; max-height: 90%;';
  lightbox.appendChild(lightboxImg);

  const closeLightbox = document.createElement('span');
  closeLightbox.textContent = '×';
  closeLightbox.style.cssText = 'position: absolute; top: 20px; right: 30px; color: white; font-size: 40px; cursor: pointer;';
  lightbox.appendChild(closeLightbox);

  galleryImages.forEach(img => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightbox.style.display = 'flex';
    });
  });

  closeLightbox.addEventListener('click', () => {
    lightbox.style.display = 'none';
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.style.display = 'none';
    }
  });

  // Wishlist functionality
  let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

  window.addToWishlist = function(courseName) {
    if (!wishlist.includes(courseName)) {
      wishlist.push(courseName);
      localStorage.setItem('wishlist', JSON.stringify(wishlist));
      alert(courseName + ' added to wishlist!');
    } else {
      alert('Already in wishlist!');
    }
  };

  window.removeFromWishlist = function(courseName) {
    wishlist = wishlist.filter(c => c !== courseName);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    location.reload();
  };

  // Display wishlist items
  const wishlistItems = document.getElementById('wishlist-items');
  const emptyWishlist = document.getElementById('empty-wishlist');
  if (wishlistItems && wishlist.length > 0) {
    wishlistItems.innerHTML = wishlist.map(course => `
      <div class="course">
        <h3>${course}</h3>
        <p>Saved for later</p>
        <button onclick="removeFromWishlist('${course}')" style="background: #ef4444; color: white; padding: 8px 15px; border: none; border-radius: 5px; cursor: pointer;">Remove</button>
      </div>
    `).join('');
  } else if (emptyWishlist && wishlist.length === 0) {
    emptyWishlist.style.display = 'block';
    wishlistItems.style.display = 'none';
  }

  // Course reviews rating system
  const ratingStars = document.querySelectorAll('.rating-star');
  ratingStars.forEach(star => {
    star.addEventListener('click', function() {
      const rating = this.getAttribute('data-rating');
      document.querySelectorAll('.rating-star').forEach(s => {
        if (s.getAttribute('data-rating') <= rating) {
          s.style.color = '#fbbf24';
        } else {
          s.style.color = '#d1d5db';
        }
      });
    });
  });

  // Contact form with email validation
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = this.querySelector('input[type="email"]').value;
      const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      
      if (isValidEmail) {
        alert('Thank you! We will get back to you soon.');
        this.reset();
      } else {
        alert('Please enter a valid email address.');
      }
    });
  }

  // Animated stats counter
  const animateStats = () => {
    const statElements = document.querySelectorAll('.stat-number');
    statElements.forEach(element => {
      const target = parseInt(element.getAttribute('data-target'));
      let current = 0;
      const increment = Math.ceil(target / 50);
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          element.textContent = target;
          clearInterval(timer);
        } else {
          element.textContent = current;
        }
      }, 30);
    });
  };

  // Trigger stats animation when scrolled into view
  const statsSection = document.getElementById('stats-section');
  if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateStats();
        observer.unobserve(statsSection);
      }
    });
    observer.observe(statsSection);
  }

  // Login button in navbar
  const loginBtn = document.getElementById('login-btn');
  if (loginBtn) {
    loginBtn.addEventListener('click', () => {
      document.getElementById('login-modal').style.display = 'flex';
    });
  }
});

// Handle Login
function handleLogin(event) {
  event.preventDefault();
  const email = event.target.querySelector('input[type="email"]').value;
  alert('Welcome! Logged in as: ' + email);
  document.getElementById('login-modal').style.display = 'none';
  event.target.reset();
}

// Handle Newsletter
function handleNewsletter(event) {
  event.preventDefault();
  const email = event.target.querySelector('input[type="email"]').value;
  alert('Great! Resources sent to: ' + email);
  document.getElementById('newsletter-modal').style.display = 'none';
  event.target.reset();
}

// Toggle Live Chat
function toggleChat() {
  const chatWidget = document.getElementById('live-chat-widget');
  const chatBtn = document.getElementById('chat-toggle-btn');
  if (chatWidget.style.display === 'none' || chatWidget.style.display === '') {
    chatWidget.style.display = 'flex';
    chatBtn.textContent = '✕';
  } else {
    chatWidget.style.display = 'none';
    chatBtn.textContent = '💬';
  }
}

// Close modals when clicking outside
window.onclick = function(event) {
  const loginModal = document.getElementById('login-modal');
  const newsletterModal = document.getElementById('newsletter-modal');
  if (event.target === loginModal) {
    loginModal.style.display = 'none';
  }
  if (event.target === newsletterModal) {
    newsletterModal.style.display = 'none';
  }
}

// Course Category Filter
function filterCourses(category) {
  const courses = document.querySelectorAll('.course[data-category]');
  const buttons = document.querySelectorAll('.category-filter');
  
  // Update button styles
  buttons.forEach(btn => {
    if (btn.textContent.includes(category === 'all' ? 'All' : category)) {
      btn.style.background = '#1d4ed8';
      btn.style.color = 'white';
    } else if (category === 'all' && btn.textContent.includes('All')) {
      btn.style.background = '#1d4ed8';
      btn.style.color = 'white';
    } else {
      btn.style.background = 'white';
      btn.style.color = '#1d4ed8';
    }
  });
  
  // Filter courses with animation
  courses.forEach(course => {
    if (category === 'all' || course.getAttribute('data-category') === category) {
      course.style.display = 'block';
      course.style.animation = 'fadeIn 0.3s ease';
    } else {
      course.style.display = 'none';
    }
  });
}

// Scroll Animation Observer
document.addEventListener('DOMContentLoaded', () => {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, observerOptions);
  
  // Add scroll animations to elements
  document.querySelectorAll('section').forEach(section => {
    section.classList.add('scroll-animate');
    observer.observe(section);
  });
});

// Enhanced Newsletter Subscription
function subscribeNewsletter(event) {
  if (event) {
    event.preventDefault();
  }
  const emailInput = event.target.querySelector('input[type="email"]') || document.querySelector('footer input[type="email"]');
  if (emailInput && emailInput.value) {
    const email = emailInput.value;
    alert('✓ Thank you for subscribing! Check your email for exclusive offers.');
    emailInput.value = '';
  }
}

// Smooth scroll to sections
function smoothScroll(elementId) {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
      if (modal.style.display === 'flex') {
        modal.style.display = 'none';
      }
    });
  }
});