/**
 * SACIN MANOVA A - PERSONAL PORTFOLIO SCRIPT
 * Features: Typewriter effect, Neural particle canvas, SleekURL Live Simulator,
 * Theme toggle, Modals, Skills filter, Toast notification system, and Scroll interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------------------------------
  // 1. DYNAMIC TYPEWRITER EFFECT
  // --------------------------------------------------------------------------
  const typewriterElement = document.getElementById('typewriter-text');
  const roles = [
    'AI & Data Science Engineer',
    'Full Stack Python Developer',
    'Data Analytics Specialist',
    'Django & SQL Developer',
    'Problem Solver & Builder'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;

  function typeEffect() {
    if (!typewriterElement) return;

    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 45;
    } else {
      typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 90;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typeSpeed = 1800; // Pause at end of text
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typeSpeed = 400; // Pause before starting next word
    }

    setTimeout(typeEffect, typeSpeed);
  }
  typeEffect();

  // --------------------------------------------------------------------------
  // 2. NEURAL / PARTICLE CONSTELLATION CANVAS
  // --------------------------------------------------------------------------
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    let animationFrameId;

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.8;
        this.speedX = (Math.random() - 0.5) * 0.7;
        this.speedY = (Math.random() - 0.5) * 0.7;
        this.color = Math.random() > 0.5 ? '#6366f1' : '#06b6d4';
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
      }

      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function initParticles() {
      particlesArray = [];
      const numberOfParticles = Math.min(Math.floor((canvas.width * canvas.height) / 18000), 75);
      for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
      }
    }
    initParticles();
    window.addEventListener('resize', initParticles);

    function connectParticles() {
      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
          const dx = particlesArray[a].x - particlesArray[b].x;
          const dy = particlesArray[a].y - particlesArray[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 110) {
            const opacity = 1 - distance / 110;
            ctx.strokeStyle = `rgba(99, 102, 241, ${opacity * 0.22})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
            ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
            ctx.stroke();
          }
        }
      }
    }

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
      }
      connectParticles();
      animationFrameId = requestAnimationFrame(animateParticles);
    }
    animateParticles();
  }

  // --------------------------------------------------------------------------
  // 3. THEME TOGGLE (DARK / LIGHT) WITH LOCAL STORAGE
  // --------------------------------------------------------------------------
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const htmlElement = document.documentElement;

  const savedTheme = localStorage.getItem('sacin_portfolio_theme') || 'dark';
  htmlElement.setAttribute('data-theme', savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = htmlElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      htmlElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('sacin_portfolio_theme', newTheme);
      showToast(`Switched to ${newTheme === 'dark' ? 'Dark' : 'Light'} Mode`, 'info');
    });
  }

  // --------------------------------------------------------------------------
  // 4. SCROLL PROGRESS BAR & ACTIVE LINK HIGHLIGHTING
  // --------------------------------------------------------------------------
  const scrollProgressBar = document.getElementById('scroll-progress');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

  window.addEventListener('scroll', () => {
    // Scroll progress
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    if (scrollProgressBar) {
      scrollProgressBar.style.width = scrolled + '%';
    }

    // Active nav link highlight
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (winScroll >= sectionTop && winScroll < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // --------------------------------------------------------------------------
  // 5. MOBILE MENU DRAWER
  // --------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('open');
      if (isOpen) {
        mobileDrawer.classList.remove('open');
        mobileMenuBtn.classList.remove('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      } else {
        mobileDrawer.classList.add('open');
        mobileMenuBtn.classList.add('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
      }
    });

    // Close mobile drawer when clicking any link
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileMenuBtn.classList.remove('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --------------------------------------------------------------------------
  // 6. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
  // --------------------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // --------------------------------------------------------------------------
  // 7. SKILLS FILTER TABS
  // --------------------------------------------------------------------------
  const skillTabs = document.querySelectorAll('.skill-tab');
  const skillCards = document.querySelectorAll('.skill-card');

  skillTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      skillTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filterValue = tab.getAttribute('data-filter');

      skillCards.forEach(card => {
        const categories = card.getAttribute('data-category').split(' ');
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeIn 0.4s ease';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // --------------------------------------------------------------------------
  // 8. INTERACTIVE LIVE SLEEKURL SIMULATOR
  // --------------------------------------------------------------------------
  const simForm = document.getElementById('simulator-form');
  const simLongUrl = document.getElementById('sim-long-url');
  const simCustomAlias = document.getElementById('sim-custom-alias');
  const simResultBox = document.getElementById('sim-result-box');
  const simResultUrl = document.getElementById('sim-result-url');
  const simCopyResultBtn = document.getElementById('sim-copy-result-btn');
  const simTestRedirectBtn = document.getElementById('sim-test-redirect-btn');
  const simResetBtn = document.getElementById('sim-reset-btn');

  const metricTotalClicks = document.getElementById('metric-total-clicks');
  const metricUniqueVisitors = document.getElementById('metric-unique-visitors');
  const simActivityList = document.getElementById('sim-activity-list');

  let clickCount = 128;
  let uniqueVisitorsCount = 94;

  if (simForm) {
    simForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const longUrl = simLongUrl.value.trim();
      let alias = simCustomAlias.value.trim();

      if (!longUrl) {
        showToast('Please enter a valid destination URL', 'warning');
        return;
      }

      // Basic Blacklist check demonstration
      const maliciousKeywords = ['phishing', 'malware', 'hack', 'steal', 'spam'];
      const hasMalware = maliciousKeywords.some(kw => longUrl.toLowerCase().includes(kw));
      if (hasMalware) {
        showToast('Blacklist Defense Triggered: Malicious pattern detected!', 'error');
        return;
      }

      // Generate random slug if alias is empty
      if (!alias) {
        const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
        alias = Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
      } else {
        // Clean alias slug
        alias = alias.toLowerCase().replace(/[^a-z0-9_-]/g, '-');
      }

      const generatedShortUrl = `https://sleek.url/${alias}`;
      simResultUrl.value = generatedShortUrl;
      simResultBox.classList.remove('hidden');

      showToast(`Short URL Created: ${generatedShortUrl}`, 'success');

      // Add to activity list
      addSimActivity(alias);
    });

    if (simResetBtn) {
      simResetBtn.addEventListener('click', () => {
        simLongUrl.value = 'https://linkedin.com/in/sacin-manova-98b012304';
        simCustomAlias.value = 'sacin-ai';
        simResultBox.classList.add('hidden');
        showToast('Simulator reset to defaults', 'info');
      });
    }

    if (simCopyResultBtn) {
      simCopyResultBtn.addEventListener('click', () => {
        copyToClipboard(simResultUrl.value, 'Short URL copied to clipboard!');
      });
    }

    if (simTestRedirectBtn) {
      simTestRedirectBtn.addEventListener('click', () => {
        clickCount++;
        uniqueVisitorsCount += (Math.random() > 0.4 ? 1 : 0);
        if (metricTotalClicks) metricTotalClicks.textContent = clickCount;
        if (metricUniqueVisitors) metricUniqueVisitors.textContent = uniqueVisitorsCount;

        const alias = simCustomAlias.value.trim() || 'sacin-ai';
        addSimActivity(alias);

        showToast(`Simulated Click Logged! HTTP 302 Redirecting to ${simLongUrl.value.substring(0, 30)}...`, 'success');
      });
    }
  }

  function addSimActivity(alias) {
    if (!simActivityList) return;
    const newActivity = document.createElement('div');
    newActivity.className = 'activity-item';
    newActivity.innerHTML = `
      <span class="act-time">Just now</span>
      <span class="act-link">sleek.url/${alias}</span>
      <span class="act-badge">200 OK</span>
    `;
    simActivityList.prepend(newActivity);
    if (simActivityList.children.length > 5) {
      simActivityList.removeChild(simActivityList.lastChild);
    }
  }

  // --------------------------------------------------------------------------
  // 9. COPY TO CLIPBOARD HANDLERS
  // --------------------------------------------------------------------------
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (textToCopy) {
        copyToClipboard(textToCopy, `Copied: ${textToCopy}`);
      }
    });
  });

  function copyToClipboard(text, successMsg) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(successMsg || 'Copied to clipboard!', 'success');
    }).catch(() => {
      // Fallback
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      showToast(successMsg || 'Copied to clipboard!', 'success');
    });
  }

  // --------------------------------------------------------------------------
  // 10. MODALS (RESUME & ARCHITECTURE)
  // --------------------------------------------------------------------------
  const resumeModal = document.getElementById('resume-modal');
  const resumeModalBtn = document.getElementById('resume-modal-btn');
  const mobileViewCvBtn = document.getElementById('mobile-view-cv-btn');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalCancelBtn = document.getElementById('modal-cancel-btn');
  const printResumeBtn = document.getElementById('print-resume-btn');
  const downloadPdfResumeBtn = document.getElementById('download-pdf-resume-btn');

  const archModal = document.getElementById('arch-modal');
  const viewSleekurlArchBtn = document.getElementById('view-sleekurl-arch-btn');
  const archCloseBtn = document.getElementById('arch-close-btn');

  function openModal(modal) {
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (resumeModalBtn) resumeModalBtn.addEventListener('click', () => openModal(resumeModal));
  if (mobileViewCvBtn) mobileViewCvBtn.addEventListener('click', () => openModal(resumeModal));
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', () => closeModal(resumeModal));
  if (modalCancelBtn) modalCancelBtn.addEventListener('click', () => closeModal(resumeModal));

  if (viewSleekurlArchBtn) viewSleekurlArchBtn.addEventListener('click', () => openModal(archModal));
  if (archCloseBtn) archCloseBtn.addEventListener('click', () => closeModal(archModal));

  // Close modals on clicking backdrop
  [resumeModal, archModal].forEach(modal => {
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          closeModal(modal);
        }
      });
    }
  });

  // Close modals on ESC key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal(resumeModal);
      closeModal(archModal);
    }
  });

  // Print / Save PDF
  if (printResumeBtn) {
    printResumeBtn.addEventListener('click', () => {
      window.print();
    });
  }
  if (downloadPdfResumeBtn) {
    downloadPdfResumeBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // --------------------------------------------------------------------------
  // 11. CONTACT FORM HANDLER
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('portfolio-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const subject = document.getElementById('contact-subject').value;
      const message = document.getElementById('contact-message').value.trim();

      if (!name || !email || !message) {
        showToast('Please fill out all required fields', 'warning');
        return;
      }

      // Simulate sending
      const submitBtn = document.getElementById('contact-submit-btn');
      const originalHTML = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending message...';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent!';
        showToast(`Thank you, ${name}! Your message regarding "${subject || 'Opportunity'}" has been dispatched.`, 'success');

        // Optional: Trigger mailto client
        const mailtoLink = `mailto:sacii1224@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Hi Sacin,\n\n${message}\n\nFrom: ${name} (${email})`)}`;
        
        setTimeout(() => {
          contactForm.reset();
          submitBtn.innerHTML = originalHTML;
          submitBtn.disabled = false;
        }, 2500);
      }, 1200);
    });
  }

  // --------------------------------------------------------------------------
  // 12. TOAST NOTIFICATION SYSTEM
  // --------------------------------------------------------------------------
  function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast-item ${type}`;

    let iconClass = 'fa-info-circle';
    if (type === 'success') iconClass = 'fa-circle-check';
    if (type === 'warning') iconClass = 'fa-triangle-exclamation';
    if (type === 'error') iconClass = 'fa-circle-xmark';

    toast.innerHTML = `
      <i class="fa-solid ${iconClass}"></i>
      <span>${message}</span>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'slideToastOut 0.3s ease forwards';
      setTimeout(() => {
        if (toast.parentNode === toastContainer) {
          toastContainer.removeChild(toast);
        }
      }, 300);
    }, 3800);
  }

  // --------------------------------------------------------------------------
  // 13. AUTO-UPDATE CURRENT YEAR
  // --------------------------------------------------------------------------
  const currentYearSpan = document.getElementById('current-year');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }
});
