/* ============================================================
   JAVASCRIPT SCRIPT - Full Stack MERN Developer Portfolio
   File: js/script.js
   ============================================================ */

// ===== LOADING SCREEN =====
window.addEventListener('load', function() {
  const loader = document.getElementById('loader');
  if (loader) {
    loader.classList.add('hidden');
  }
});

// ===== THEME TOGGLE WITH LOCAL STORAGE PERSISTENCE =====
(function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  const icon = themeToggle ? themeToggle.querySelector('i') : null;
  
  // Check saved theme
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  // Apply theme
  function setTheme(theme) {
    if (theme === 'light') {
      document.body.classList.add('light-theme');
      if (icon) {
        icon.className = 'fas fa-sun';
      }
    } else {
      document.body.classList.remove('light-theme');
      if (icon) {
        icon.className = 'fas fa-moon';
      }
    }
    localStorage.setItem('theme', theme);
  }
  
  // Determine initial theme
  if (savedTheme) {
    setTheme(savedTheme);
  } else if (prefersDark) {
    setTheme('dark');
  } else {
    setTheme('dark'); // default to dark
  }
  
  // Toggle handler
  if (themeToggle) {
    themeToggle.addEventListener('click', function() {
      const current = document.body.classList.contains('light-theme') ? 'light' : 'dark';
      const next = current === 'light' ? 'dark' : 'light';
      setTheme(next);
    });
  }
})();

// ===== TYPING ANIMATION =====
(function initTyping() {
  const typed = document.getElementById('typedText');
  if (!typed) return;
  
  const words = [
    'Full Stack MERN Developer',
    'React.js Developer',
    'Node.js Developer',
    'MongoDB Expert',
    'JavaScript Craftsman'
  ];
  
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let timeoutId = null;
  
  function typeEffect() {
    const currentWord = words[wordIndex];
    
    if (!isDeleting && charIndex <= currentWord.length) {
      typed.textContent = currentWord.substring(0, charIndex);
      charIndex++;
      timeoutId = setTimeout(typeEffect, 100 + Math.random() * 40);
    } else if (isDeleting && charIndex >= 0) {
      typed.textContent = currentWord.substring(0, charIndex);
      charIndex--;
      timeoutId = setTimeout(typeEffect, 50);
    } else {
      isDeleting = !isDeleting;
      if (!isDeleting) {
        wordIndex = (wordIndex + 1) % words.length;
      }
      timeoutId = setTimeout(typeEffect, 400);
    }
  }
  
  typeEffect();
})();

// ===== MOBILE NAVIGATION =====
(function initMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function(e) {
      e.stopPropagation();
      navLinks.classList.toggle('open');
    });
    
    // Close nav when clicking a link
    navLinks.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        navLinks.classList.remove('open');
      });
    });
    
    // Close nav when clicking outside
    document.addEventListener('click', function(e) {
      if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
        navLinks.classList.remove('open');
      }
    });
  }
})();

// ===== SMOOTH SCROLLING =====
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const navHeight = document.getElementById('navbar')?.offsetHeight || 80;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
})();

// ===== SCROLL PROGRESS BAR =====
(function initProgressBar() {
  const progressBar = document.getElementById('progress-bar');
  if (!progressBar) return;
  
  window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    progressBar.style.width = progress + '%';
  });
})();

// ===== ACTIVE NAVBAR LINK =====
(function initActiveNav() {
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = ['hero', 'about', 'skills', 'services', 'projects', 'experience', 'testimonials', 'contact'];
  
  function updateActiveLink() {
    const scrollPos = window.pageYOffset + 150;
    let currentSection = 'hero';
    
    sections.forEach(function(id) {
      const section = document.getElementById(id);
      if (section) {
        const offsetTop = section.offsetTop;
        const offsetBottom = offsetTop + section.offsetHeight;
        if (scrollPos >= offsetTop && scrollPos < offsetBottom) {
          currentSection = id;
        }
      }
    });
    
    navLinks.forEach(function(link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentSection) {
        link.classList.add('active');
      }
    });
  }
  
  window.addEventListener('scroll', function() {
    requestAnimationFrame(updateActiveLink);
  });
  
  // Initial call
  setTimeout(updateActiveLink, 100);
})();

// ===== STICKY NAVBAR SHADOW =====
(function initNavbarShadow() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  
  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
})();

// ===== BACK TO TOP BUTTON =====
(function initBackToTop() {
  const backTop = document.getElementById('back-top');
  if (!backTop) return;
  
  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 400) {
      backTop.classList.add('visible');
    } else {
      backTop.classList.remove('visible');
    }
  });
  
  backTop.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
})();

// ===== SCROLL REVEAL ANIMATIONS =====
(function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length === 0) return;
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Optionally unobserve after reveal for performance
        // observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });
  
  revealElements.forEach(function(el) {
    observer.observe(el);
  });
})();

// ===== SKILL BARS ANIMATION =====
(function initSkillBars() {
  const skillFills = document.querySelectorAll('.skill-bar-fill');
  if (skillFills.length === 0) return;
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const width = fill.getAttribute('data-width');
        if (width) {
          fill.style.width = width + '%';
        }
        // Unobserve after animation
        observer.unobserve(fill);
      }
    });
  }, {
    threshold: 0.3
  });
  
  skillFills.forEach(function(fill) {
    observer.observe(fill);
  });
})();

// ===== COUNTER ANIMATION =====
(function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (counters.length === 0) return;
  
  function animateCounter(element, target, duration) {
    const start = 0;
    const startTime = performance.now();
    const isFloat = target % 1 !== 0;
    
    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = start + (target - start) * progress;
      
      element.textContent = isFloat ? current.toFixed(1) : Math.floor(current);
      
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = isFloat ? target.toFixed(1) : target;
        element.style.opacity = '1';
      }
    }
    
    element.style.opacity = '0';
    requestAnimationFrame(updateCounter);
  }
  
  const counterObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.getAttribute('data-target')) || 0;
        const duration = parseFloat(el.getAttribute('data-duration')) || 2000;
        animateCounter(el, target, duration);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.3 });
  
  counters.forEach(function(counter) {
    counterObserver.observe(counter);
  });
})();

// ===== RESUME DOWNLOAD FUNCTION =====
(function initResumeDownload() {
  // Resume content as plain text
  const resumeContent = `
MUHAMMAD MUDASIR
Full Stack MERN Developer
Lahore, Pakistan
(+92) 3296649407 | muhammadmudasir523@gmail.com
linkedin.com/in/m-mudasir-01 | github.com/mudasir-01

================================================================================

PROFESSIONAL SUMMARY
Full Stack MERN Developer with 1 year of hands-on experience building modern, 
responsive, and scalable web applications using MongoDB, Express.js, React.js, 
and Node.js. Proficient in developing REST APIs, implementing JWT authentication, 
and integrating frontend interfaces with backend services. Passionate about 
writing clean, maintainable code and delivering SEO-friendly, performance-optimized 
solutions.

================================================================================

TECHNICAL SKILLS

Frontend:     HTML5, CSS3, JavaScript (ES6+), React.js, Responsive Web Design
Backend:      Node.js, Express.js, REST API Development, JWT Authentication
Database:     MongoDB, Mongoose ODM
Tools:        Git, GitHub, Postman, Vercel, VS Code
Other:        CRUD Applications, API Integration, SEO Optimization

================================================================================

EXPERIENCE

Arfa Karim Technology Incubator | Web Developer
2025 – Present · 1 Year

• Developed responsive and user-friendly web interfaces using HTML5, CSS3, 
  JavaScript, and React.js
• Built and integrated REST APIs with Node.js and Express.js for seamless 
  backend communication
• Designed and managed MongoDB databases using Mongoose ODM for efficient 
  data storage and retrieval
• Implemented secure user authentication and authorization using JWT
• Converted UI/UX designs into responsive, cross-browser compatible web interfaces
• Built reusable React components to improve code maintainability and consistency
• Optimized application performance and implemented SEO best practices
• Collaborated with team members using Git and GitHub for version control

================================================================================

FEATURED PROJECTS

1. Student Task Management System (Full Stack MERN)
   • Full-stack application with JWT authentication, CRUD operations
   • Protected routes, REST APIs, MongoDB integration, responsive dashboard
   • GitHub: https://github.com/mudasir-01/mern-project

2. Food Delivery REST API (Backend)
   • Secure RESTful API with Node.js, Express.js, MongoDB
   • JWT authentication, CRUD operations, clean API architecture
   • GitHub: https://github.com/mudasir-01/food-delivery

3. Real Estate VA Website (Frontend)
   • Professional responsive business website
   • HTML5, CSS3, JavaScript, responsive design
   • Live: https://real-estate-va.vercel.app/

4. Tech Company Website (Frontend)
   • Modern IT company website with animations and interactive UI
   • HTML5, CSS3, JavaScript, SEO-friendly architecture
   • Live: https://tech-compant-website.vercel.app/

================================================================================

EDUCATION

Allama Iqbal Open University | FSC, Pre Engineering
Relevant Coursework: Web Development, Programming Fundamentals, 
Object-Oriented Programming (OOP), Database Management Systems (DBMS), 
Software Engineering.

================================================================================

CERTIFICATIONS

Web Development - International Level 3 (Part B)
Arfa Karim Technology Incubator, 2026

================================================================================

LANGUAGES

English    — Professional Working
Urdu       — Native
Punjabi    — Native

================================================================================

KEY ACHIEVEMENTS

✓ Developed 4+ full-stack and frontend projects with real-world applications
✓ Built secure REST APIs with JWT authentication and authorization
✓ Implemented CRUD operations with MongoDB and Mongoose
✓ Created responsive, SEO-optimized web applications
✓ Experience with Git version control and collaborative development
✓ Strong focus on clean, maintainable, and performance-optimized code

================================================================================

References available upon request.
  `;

  // Function to download resume
  function downloadResume() {
    // Create a blob with the resume content
    const blob = new Blob([resumeContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Muhammad_Mudasir_Full_Stack_MERN_Developer_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  // Attach to all resume download buttons
  const downloadButtons = [
    document.getElementById('downloadResumeBtn'),
    document.getElementById('downloadResumeBtn2'),
    document.getElementById('downloadResumeFooter'),
    document.getElementById('resumeNavLink')
  ];

  downloadButtons.forEach(function(btn) {
    if (btn) {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        downloadResume();
      });
    }
  });

  console.log('✅ Resume download functionality ready');
})();

// ===== CONTACT FORM VALIDATION WITH SUCCESS MESSAGE =====
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    const subject = document.getElementById('subject');
    let isValid = true;
    
    // Clear previous errors
    form.querySelectorAll('.error-message').forEach(function(el) {
      el.classList.remove('show');
    });
    
    // Remove previous success message
    const existingSuccess = form.querySelector('.success-message');
    if (existingSuccess) existingSuccess.remove();
    
    // Validate name
    if (!name || name.value.trim().length < 2) {
      showError(name, 'Please enter your full name (at least 2 characters)');
      isValid = false;
    }
    
    // Validate email
    if (email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value.trim())) {
        showError(email, 'Please enter a valid email address');
        isValid = false;
      }
    }
    
    // Validate message
    if (!message || message.value.trim().length < 10) {
      showError(message, 'Please enter a message (at least 10 characters)');
      isValid = false;
    }
    
    if (isValid) {
      // Simulate form submission
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalHTML = submitBtn ? submitBtn.innerHTML : 'Send Message';
      
      if (submitBtn) {
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
      }
      
      // Simulate API call
      setTimeout(function() {
        if (submitBtn) {
          submitBtn.innerHTML = '<i class="fas fa-check-circle"></i> Sent!';
          submitBtn.style.background = '#00b894';
        }
        
        // Show success message
        showSuccessMessage(form);
        
        // Reset form after delay
        setTimeout(function() {
          form.reset();
          if (submitBtn) {
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
            submitBtn.style.background = '';
            submitBtn.disabled = false;
          }
        }, 2500);
      }, 1500);
    }
  });
  
  function showError(input, message) {
    if (!input) return;
    input.style.borderColor = '#fd79a8';
    
    // Find or create error message
    let errorEl = input.parentElement?.querySelector('.error-message');
    if (!errorEl) {
      errorEl = document.createElement('div');
      errorEl.className = 'error-message';
      if (input.parentElement) {
        input.parentElement.insertBefore(errorEl, input.nextSibling);
      }
    }
    errorEl.textContent = message;
    errorEl.classList.add('show');
    
    // Remove error on input
    input.addEventListener('input', function() {
      input.style.borderColor = '';
      if (errorEl) {
        errorEl.classList.remove('show');
      }
    }, { once: true });
  }
  
  function showSuccessMessage(form) {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.style.cssText = `
      background: rgba(0, 184, 148, 0.15);
      border: 1px solid #00b894;
      color: #00b894;
      padding: 14px 20px;
      border-radius: 12px;
      margin-top: 12px;
      text-align: center;
      font-weight: 500;
      animation: fadeIn 0.5s ease;
    `;
    successDiv.innerHTML = '✅ Message sent successfully! I\'ll get back to you soon.';
    form.appendChild(successDiv);
    
    // Auto remove after 5 seconds
    setTimeout(function() {
      successDiv.style.opacity = '0';
      successDiv.style.transition = 'opacity 0.5s';
      setTimeout(function() {
        if (successDiv.parentNode) {
          successDiv.remove();
        }
      }, 500);
    }, 5000);
  }
})();

// ===== RIPPLE BUTTON EFFECT =====
(function initRipple() {
  document.querySelectorAll('.ripple').forEach(function(btn) {
    btn.addEventListener('mousemove', function(e) {
      const rect = btn.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      btn.style.setProperty('--x', x + '%');
      btn.style.setProperty('--y', y + '%');
    });
  });
})();

// ===== SCROLL INDICATOR FADE =====
(function initScrollIndicator() {
  const indicator = document.querySelector('.scroll-indicator');
  if (!indicator) return;
  
  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 100) {
      indicator.style.opacity = '0';
      indicator.style.pointerEvents = 'none';
    } else {
      indicator.style.opacity = '1';
      indicator.style.pointerEvents = 'auto';
    }
  });
})();

// ===== PERFORMANCE: LAZY LOADING FOR IMAGES =====
(function initLazyLoading() {
  const images = document.querySelectorAll('img[data-src]');
  if (images.length === 0) return;
  
  const imageObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        const img = entry.target;
        const src = img.getAttribute('data-src');
        if (src) {
          img.src = src;
          img.removeAttribute('data-src');
        }
        imageObserver.unobserve(img);
      }
    });
  });
  
  images.forEach(function(img) {
    imageObserver.observe(img);
  });
})();

// ===== KEYBOARD ACCESSIBILITY =====
(function initKeyboardNav() {
  // Allow Enter key to trigger links and buttons
  document.querySelectorAll('a, button').forEach(function(element) {
    element.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        this.click();
      }
    });
  });
})();

// ===== CONSOLE WELCOME =====
console.log('%c🚀 Muhammad Mudasir · Full Stack MERN Developer', 'font-size:20px; font-weight:bold; color:#6c5ce7;');
console.log('%c📧 muhammadmudasir5223@gmail.com | 🐙 github.com/mudasir-01', 'font-size:14px; color:#b0bcdb;');
console.log('%c💼 Open for freelance opportunities on Fiverr & Upwork', 'font-size:14px; color:#a29bfe;');
console.log('%c📄 Download my resume: Click the "Resume" link in the navbar or contact section', 'font-size:12px; color:#6c5ce7;');