// Debounce scroll events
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

// Use RequestAnimationFrame for smooth animations
function smoothScroll(target) {
  const startPosition = window.pageYOffset;
  const targetPosition = target.getBoundingClientRect().top + startPosition;
  const distance = targetPosition - startPosition;
  let startTime = null;

  function animation(currentTime) {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const run = ease(timeElapsed, startPosition, distance, 600);
    window.scrollTo(0, run);
    if (timeElapsed < 600) requestAnimationFrame(animation);
  }

  function ease(t, b, c, d) {
    t /= d / 2;
    if (t < 1) return c / 2 * t * t + b;
    t--;
    return -c / 2 * (t * (t - 2) - 1) + b;
  }

  requestAnimationFrame(animation);
}

// Add fade-in animations when elements enter viewport
const observerOptions = {
  root: null,
  threshold: 0.1,
  rootMargin: "0px"
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.card, .symbol-card, .leader-card').forEach(el => {
  el.classList.add('animate-on-scroll');
  observer.observe(el);
});

// Anthem Player
document.addEventListener('DOMContentLoaded', () => {
  const anthem = document.getElementById('anthem');
  const playBtn = document.getElementById('anthem-btn');
  const lyrics = document.getElementById('lyrics');
  let isPlaying = false;

  playBtn.addEventListener('click', () => {
    if (!isPlaying) {
      anthem.play().then(() => {
        isPlaying = true;
        playBtn.textContent = '⏸ Pause Anthem';
        lyrics.classList.add('show-lyrics');
      }).catch(err => {
        console.error('Audio failed to play:', err);
      });
    } else {
      anthem.pause();
      isPlaying = false;
      playBtn.textContent = '▶ Play Anthem';
    }
  });

  anthem.addEventListener('ended', () => {
    isPlaying = false;
    playBtn.textContent = '▶ Play Anthem';
  });

  // Countdown Timer
  // Use requestAnimationFrame for countdown
  let countdownFrame;

  function updateCountdown() {
    const now = new Date();
    const targetDate = new Date(now.getFullYear(), 7, 14);
    if (now > targetDate) {
      targetDate.setFullYear(targetDate.getFullYear() + 1);
    }
    const diff = targetDate - now;

    document.getElementById('countdown').textContent =
      `Countdown to 14 August: ${Math.floor(diff / (1000 * 60 * 60 * 24))}d ` +
      `${Math.floor((diff / (1000 * 60 * 60)) % 24)}h ` +
      `${Math.floor((diff / (1000 * 60)) % 60)}m ` +
      `${Math.floor((diff / 1000) % 60)}s`;

    countdownFrame = requestAnimationFrame(updateCountdown);
  }

  // Clean up on page hide
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(countdownFrame);
    } else {
      updateCountdown();
    }
  });

  updateCountdown();

  // Particle.js initialization
  if (window.particlesJS) {
    particlesJS.load('hero', './assets/particles.json', function () {
      console.log('particles.js loaded');
    });
  }
});

// Lazy load images
document.addEventListener('DOMContentLoaded', () => {
  const images = document.querySelectorAll('img[loading="lazy"]');
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach(img => imageObserver.observe(img));
});