// Theme toggle functionality

document.addEventListener('DOMContentLoaded', function() {
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;
  const profileImg = document.getElementById('profileImage'); // 👈 إضافة

  // function لتغيير الصورة حسب المود
  function updateProfileImage(theme) {
    if (!profileImg) return;
    
    if (theme === 'dark') {
      profileImg.src = "img/ahmed2.png";
    } else {
      profileImg.src = "img/Ahmed.jpeg";
    }
  }

  // Check for saved theme preference or default to light
  const currentTheme = localStorage.getItem('theme') || 'light';
  
  // Apply the saved theme on page load
  if (currentTheme === 'dark') {
    body.setAttribute('data-theme', 'dark');
  } else {
    body.removeAttribute('data-theme');
  }

  // 👇 تحديث الصورة أول ما الصفحة تفتح
  updateProfileImage(currentTheme);
  
  // Toggle theme when button is clicked
  themeToggle.addEventListener('click', function() {
    let newTheme;

    if (body.getAttribute('data-theme') === 'dark') {
      body.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
      newTheme = 'light';
    } else {
      body.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
      newTheme = 'dark';
    }

    // 👇 تغيير الصورة مع المود
    updateProfileImage(newTheme);
  });
  
  // Initialize AOS (Animate On Scroll)
  AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true,
    mirror: false
  });
  
  // Animate progress bars when they come into view
  const progressBars = document.querySelectorAll('.progress-bar');
  
  const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const progressBar = entry.target;
        const width = progressBar.getAttribute('data-width');
        progressBar.style.width = width + '%';
        observer.unobserve(progressBar);
      }
    });
  }, observerOptions);
  
  progressBars.forEach(bar => {
    observer.observe(bar);
  });
  
  // Navbar background on scroll
  const navbar = document.querySelector('.navbar');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.backgroundColor = 'var(--bg-primary)';
      navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
      navbar.style.backgroundColor = 'var(--bg-primary)';
      navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
  });
  
  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });
  
  // Add floating animation to profile image
  const profileImgContainer = document.querySelector('.profile-img-container');
  if (profileImgContainer) {
    profileImgContainer.classList.add('floating');
  }
  
  // Add typing effect to hero text
  const heroText = document.querySelector('.hero .lead');
  if (heroText) {
    const text = heroText.textContent;
    heroText.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
      if (i < text.length) {
        heroText.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    };
    
    // Start typing after a short delay
    setTimeout(typeWriter, 500);
  }
});