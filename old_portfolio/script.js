// ===== FUTURISTIC H∆D PORTFOLIO JAVASCRIPT =====

// Supabase Configuration (Replace with your actual credentials)
const SUPABASE_URL = 'https://your-project.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-key';

// Initialize Supabase client (uncomment when you have credentials)
// import { createClient } from 'https://cdn.skypack.dev/@supabase/supabase-js@2';
// const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ===== PARTICLE SYSTEM =====
class ParticleSystem {
  constructor() {
    this.particles = [];
    this.particleCount = 70; // Increased for more vibrant effect
    this.container = document.getElementById('particlesBg');
    this.init();
  }

  init() {
    for (let i = 0; i < this.particleCount; i++) {
      this.createParticle();
    }
  }

  createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Random positioning and animation delay
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 20 + 's';
    particle.style.animationDuration = (12 + Math.random() * 8) + 's';
    
    // Random size variation
    const size = 1 + Math.random() * 3;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    
    // Random opacity with better visibility
    particle.style.opacity = 0.4 + Math.random() * 0.5;
    
    this.container.appendChild(particle);
    this.particles.push(particle);
  }
}

// ===== CURSOR TRAIL EFFECT =====
function initCursorTrail() {
  const coords = { x: 0, y: 0 };
  const circles = document.querySelectorAll(".cursor-circle");
  
  // Create cursor trail elements if they don't exist
  if (circles.length === 0) {
    for (let i = 0; i < 20; i++) {
      const circle = document.createElement('div');
      circle.className = 'cursor-circle';
      document.body.appendChild(circle);
    }
  }
  
  const newCircles = document.querySelectorAll(".cursor-circle");
  newCircles.forEach((circle) => {
    circle.x = 0;
    circle.y = 0;
  });
  
  window.addEventListener("mousemove", (e) => {
    coords.x = e.clientX;
    coords.y = e.clientY;
  });
  
  function animateCircles() {
    let x = coords.x;
    let y = coords.y;
    
    newCircles.forEach((circle, index) => {
      circle.style.left = x - 12 + "px";
      circle.style.top = y - 12 + "px";
      circle.style.transform = `scale(${(newCircles.length - index) / newCircles.length})`;
      
      circle.x = x;
      circle.y = y;
      
      const nextCircle = newCircles[index + 1] || newCircles[0];
      x += (nextCircle.x - x) * 0.3;
      y += (nextCircle.y - y) * 0.3;
    });
    
    requestAnimationFrame(animateCircles);
  }
  
  animateCircles();
}

// ===== SCROLL PROGRESS INDICATOR =====
function initScrollProgress() {
  const progressBar = document.getElementById('scrollProgress');
  const backToTopBtn = document.getElementById('backToTop');
  
  window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
    
    // Show/hide back to top button
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });
  
  // Back to top functionality
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// ===== SMOOTH SCROLLING =====
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const headerHeight = document.querySelector('.site-header').offsetHeight;
        const targetPosition = target.offsetTop - headerHeight - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
      }
    });
  }, observerOptions);

  // Observe all reveal-up elements
  document.querySelectorAll('.reveal-up').forEach(el => {
    observer.observe(el);
  });
}

// ===== HEADER SCROLL EFFECT =====
function initHeaderScrollEffect() {
  const header = document.querySelector('.site-header');
  let lastScrollY = window.scrollY;

  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 100) {
      header.style.background = 'rgba(0, 0, 0, 0.95)';
      header.style.backdropFilter = 'blur(20px)';
    } else {
      header.style.background = 'rgba(0, 0, 0, 0.8)';
      header.style.backdropFilter = 'blur(20px)';
    }

    // Hide/show header on scroll
    if (currentScrollY > lastScrollY && currentScrollY > 200) {
      header.style.transform = 'translateY(-100%)';
    } else {
      header.style.transform = 'translateY(0)';
    }

    lastScrollY = currentScrollY;
  });
}

// ===== GLOW EFFECTS =====
function initGlowEffects() {
  const glowElements = document.querySelectorAll('.glow-btn, .skill-card, .project-card');
  
  glowElements.forEach(element => {
    element.addEventListener('mouseenter', function() {
      this.style.boxShadow = '0 0 35px rgba(139, 92, 246, 0.5), 0 0 15px rgba(59, 130, 246, 0.3)';
      this.style.transform = 'translateY(-3px)';
    });
    
    element.addEventListener('mouseleave', function() {
      this.style.boxShadow = '';
      this.style.transform = '';
    });
  });
}

// ===== CONTACT FORM HANDLING =====
function initContactForm() {
  const form = document.getElementById('contactForm');
  const statusDiv = document.getElementById('formStatus');

  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const formData = new FormData(form);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
      created_at: new Date().toISOString()
    };

    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    try {
      // Simulate form submission (replace with actual Supabase call)
      await simulateFormSubmission(data);
      
      // Success state
      statusDiv.className = 'form-status success';
      statusDiv.textContent = 'Message sent successfully! I\'ll get back to you soon.';
      statusDiv.style.display = 'block';
      
      // Reset form
      form.reset();
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        statusDiv.style.display = 'none';
      }, 5000);
      
    } catch (error) {
      // Error state
      statusDiv.className = 'form-status error';
      statusDiv.textContent = 'Failed to send message. Please try again.';
      statusDiv.style.display = 'block';
      
      console.error('Form submission error:', error);
    } finally {
      // Reset button
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });
}

// Simulate form submission (replace with actual Supabase integration)
async function simulateFormSubmission(data) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate network delay
      if (Math.random() > 0.1) { // 90% success rate for demo
        resolve(data);
      } else {
        reject(new Error('Network error'));
      }
    }, 2000);
  });
}

// ===== GITHUB PROJECTS INTEGRATION =====
async function loadProjects() {
  try {
    // Fetch pinned repositories from GitHub
    const username = 'Ilyeshdf';
    
    // GitHub GraphQL API to get pinned repos
    const query = `
      query {
        user(login: "${username}") {
          pinnedItems(first: 6, types: REPOSITORY) {
            nodes {
              ... on Repository {
                name
                description
                url
                homepageUrl
                stargazerCount
                primaryLanguage {
                  name
                }
                createdAt
              }
            }
          }
        }
      }
    `;
    
    const response = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Note: For production, you'll need to add your GitHub token here
        // 'Authorization': 'Bearer YOUR_GITHUB_TOKEN'
      },
      body: JSON.stringify({ query })
    });
    
    // If GraphQL fails, fallback to regular API with custom logic
    if (!response.ok) {
      console.log('GraphQL API unavailable, using fallback method');
      return loadProjectsFallback();
    }
    
    const data = await response.json();
    
    if (data.errors) {
      console.log('GraphQL errors, using fallback method');
      return loadProjectsFallback();
    }
    
    const repos = data.data?.user?.pinnedItems?.nodes || [];
    
    // Filter: only repos with language
    const filteredRepos = repos.filter(repo => repo.primaryLanguage?.name);
    
    // Format projects
    const projects = filteredRepos.map(repo => ({
      id: repo.url,
      name: repo.name,
      description: repo.description || 'A project showcasing my development skills.',
      image_url: `https://opengraph.githubassets.com/1/${username}/${repo.name}`,
      live_url: repo.homepageUrl || repo.url,
      source_url: repo.url,
      stars: repo.stargazerCount,
      language: repo.primaryLanguage?.name,
      created_at: repo.createdAt
    }));
    
    if (projects.length === 0) {
      return loadProjectsFallback();
    }
    
    renderProjects(projects);
    
  } catch (error) {
    console.error('Error loading pinned projects:', error);
    loadProjectsFallback();
  }
}

// Fallback: Load top repositories if pinned repos unavailable
async function loadProjectsFallback() {
  try {
    const username = 'Ilyeshdf';
    const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=20`);
    
    if (!response.ok) throw new Error('Failed to fetch projects');
    
    const repos = await response.json();
    
    // Filter: only repos with language and source code
    const projects = repos
      .filter(repo => !repo.fork) // Exclude forked repos
      .filter(repo => repo.language) // Must have a programming language
      .filter(repo => !repo.private) // Must be public (has source code)
      .slice(0, 6) // Limit to 6 projects
      .map(repo => ({
        id: repo.id,
        name: repo.name,
        description: repo.description || 'A project showcasing my development skills.',
        image_url: `https://opengraph.githubassets.com/1/${username}/${repo.name}`,
        live_url: repo.homepage || repo.html_url,
        source_url: repo.html_url,
        stars: repo.stargazers_count,
        language: repo.language,
        created_at: repo.created_at
      }));
    
    renderProjects(projects);
    
  } catch (error) {
    console.error('Error loading projects:', error);
    showProjectsError();
  }
}

function renderProjects(projects) {
  const projectsGrid = document.getElementById('projectsGrid');
  
  // Filter again to ensure only projects with language and source code
  const validProjects = projects.filter(p => p.language && p.source_url);
  
  if (!validProjects || validProjects.length === 0) {
    showProjectsError();
    return;
  }
  
  projectsGrid.innerHTML = validProjects.map(project => `
    <div class="project-card reveal-up">
      <div class="project-image">
        <img src="${project.image_url}" alt="${project.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x200/1a1a2e/a855f7?text=${encodeURIComponent(project.name)}'">
      </div>
      <div class="project-content">
        <h3 class="project-title">${project.name}</h3>
        <p class="project-description">${project.description}</p>
        <div class="project-tech"><span class="tech-badge">${project.language}</span></div>
        ${project.stars ? `<div class="project-stats">⭐ ${project.stars} stars</div>` : ''}
        <div class="project-actions">
          ${project.live_url !== project.source_url ? `<a class="btn small glow-btn" href="${project.live_url}" target="_blank" rel="noopener">View Project</a>` : ''}
          <a class="btn small ghost glow-btn" href="${project.source_url}" target="_blank" rel="noopener">Source Code</a>
        </div>
      </div>
    </div>
  `).join('');
  
  // Re-initialize scroll animations for new elements
  initScrollAnimations();
}

function showProjectsError() {
  const projectsGrid = document.getElementById('projectsGrid');
  projectsGrid.innerHTML = `
    <div class="project-card reveal-up">
      <div class="project-content">
        <h3 class="project-title">Projects Coming Soon</h3>
        <p class="project-description">I'm currently working on some amazing projects. Check back soon to see my latest work!</p>
      </div>
    </div>
  `;
}

// ===== TYPING ANIMATION =====
function initTypingAnimation() {
  const elements = document.querySelectorAll('[data-typing]');
  
  elements.forEach(element => {
    const text = element.textContent;
    element.textContent = '';
    element.style.borderRight = '2px solid #a855f7';
    
    let i = 0;
    const typeWriter = () => {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
      } else {
        element.style.borderRight = 'none';
      }
    };
    
    // Start typing animation when element is in view
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(typeWriter, 500);
          observer.unobserve(entry.target);
        }
      });
    });
    
    observer.observe(element);
  });
}

// ===== PARALLAX EFFECTS =====
function initParallaxEffects() {
  const parallaxElements = document.querySelectorAll('[data-parallax]');
  
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    parallaxElements.forEach(element => {
      const speed = element.dataset.parallax || 0.5;
      const yPos = -(scrolled * speed);
      element.style.transform = `translateY(${yPos}px)`;
    });
  });
}

// ===== UTILITY FUNCTIONS =====
function setCurrentYear() {
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// ===== INITIALIZATION =====
function init() {
  // Initialize all components
  new ParticleSystem();
  initCursorTrail();
  initScrollProgress();
  initSmoothScroll();
  initScrollAnimations();
  initHeaderScrollEffect();
  initGlowEffects();
  initContactForm();
  loadProjects();
  initTypingAnimation();
  initParallaxEffects();
  setCurrentYear();
  
  // Add loaded class to body for CSS transitions
  setTimeout(() => {
    document.body.classList.add('loaded');
  }, 100);
  
  console.log('🚀 H∆D Portfolio initialized successfully!');
}

// ===== EVENT LISTENERS =====
document.addEventListener('DOMContentLoaded', init);

// Handle window resize
window.addEventListener('resize', debounce(() => {
  // Recalculate any size-dependent animations
  console.log('Window resized');
}, 250));

// Handle page visibility change
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    // Pause animations when tab is not visible
    document.body.style.animationPlayState = 'paused';
  } else {
    // Resume animations when tab becomes visible
    document.body.style.animationPlayState = 'running';
  }
});

// ===== PERFORMANCE MONITORING =====
if ('performance' in window) {
  window.addEventListener('load', () => {
    const perfData = performance.getEntriesByType('navigation')[0];
    console.log(`⚡ Page loaded in ${Math.round(perfData.loadEventEnd - perfData.fetchStart)}ms`);
  });
}

// ===== ERROR HANDLING =====
window.addEventListener('error', (e) => {
  console.error('Global error:', e.error);
});

window.addEventListener('unhandledrejection', (e) => {
  console.error('Unhandled promise rejection:', e.reason);
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ParticleSystem,
    init,
    loadProjects,
    initContactForm
  };
}