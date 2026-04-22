// ===== NAVIGATION TOGGLE =====
function toggleMenu() {
  const navLinks = document.getElementById('navLinks');
  if (navLinks) {
    navLinks.classList.toggle('show');
  }
}

// ===== ACTIVE NAV LINK =====
document.addEventListener('DOMContentLoaded', function () {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
});

// ===== CONTACT FORM HANDLER =====
function handleContactForm(event) {
  event.preventDefault();
  const form = event.target;
  const name = form.querySelector('#name') ? form.querySelector('#name').value.trim() : '';
  const email = form.querySelector('#email') ? form.querySelector('#email').value.trim() : '';
  const mobile = form.querySelector('#mobile') ? form.querySelector('#mobile').value.trim() : '';
  const message = form.querySelector('#message') ? form.querySelector('#message').value.trim() : '';

  if (!name || !email || !mobile || !message) {
    alert('Please fill in all required fields.');
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  if (!/^\d{10}$/.test(mobile)) {
    alert('Please enter a valid 10-digit mobile number.');
    return;
  }

  // Show success message
  const successMsg = document.getElementById('contactSuccess');
  if (successMsg) {
    successMsg.style.display = 'block';
    form.reset();
    setTimeout(() => { successMsg.style.display = 'none'; }, 5000);
  }
}

// ===== FEEDBACK FORM HANDLER =====
function handleFeedbackForm(event) {
  event.preventDefault();
  const form = event.target;
  const name = form.querySelector('#fbName') ? form.querySelector('#fbName').value.trim() : '';
  const mobile = form.querySelector('#fbMobile') ? form.querySelector('#fbMobile').value.trim() : '';

  if (!name) {
    alert('Please enter your name.');
    return;
  }

  const successMsg = document.getElementById('feedbackSuccess');
  if (successMsg) {
    successMsg.style.display = 'block';
    form.reset();
    setTimeout(() => { successMsg.style.display = 'none'; }, 5000);
  }
}

// ===== SCROLL ANIMATION =====
function animateOnScroll() {
  const elements = document.querySelectorAll('.card, .product-thumb, .service-card, .step, .testimonial-card, .product-card');
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.style.opacity = '1';
      el.style.transform = el.style.transform.replace('translateY(20px)', 'translateY(0)');
    }
  });
}

// Initialize scroll animations
document.addEventListener('DOMContentLoaded', function () {
  const elements = document.querySelectorAll('.card, .product-thumb, .service-card, .step, .testimonial-card, .product-card');
  elements.forEach(el => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    el.style.transform = 'translateY(20px)';
  });
  window.addEventListener('scroll', animateOnScroll);
  setTimeout(animateOnScroll, 100); // Initial check
});

// ===== COUNTER ANIMATION =====
function animateCounter(el, target, suffix) {
  let count = 0;
  const step = Math.ceil(target / 60);
  const timer = setInterval(() => {
    count += step;
    if (count >= target) { count = target; clearInterval(timer); }
    el.textContent = count + suffix;
  }, 25);
}

// ===== CLOSE NAV ON LINK CLICK (MOBILE) =====
document.addEventListener('DOMContentLoaded', function () {
  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      const nav = document.getElementById('navLinks');
      if (nav) nav.classList.remove('show');
    });
  });
});
