// Welcome Screen and Music functionality
document.addEventListener('DOMContentLoaded', function() {
    const welcomeScreen = document.getElementById('welcome-screen');
    const mainContent = document.getElementById('main-content');
    const startBtn = document.getElementById('start-experience');
    const backgroundMusic = document.getElementById('background-music');
    const musicToggle = document.getElementById('music-toggle');
    const volumeSlider = document.getElementById('volume-slider');

    // Welcome screen handler
    startBtn.addEventListener('click', function() {
        // Success animation
        welcomeScreen.classList.add('welcome-success');
        
        setTimeout(() => {
            welcomeScreen.style.display = 'none';
            mainContent.classList.remove('hidden');
            
            // Auto-play music after entering
            playBackgroundMusic();
            
            // Initialize main website features
            initializeMainFeatures();
        }, 800);
    });

    // Music controls
    let isPlaying = false;

    musicToggle.addEventListener('click', function() {
        if (isPlaying) {
            backgroundMusic.pause();
            isPlaying = false;
        } else {
            backgroundMusic.play().then(() => {
                isPlaying = true;
            }).catch(error => {
                console.log('Play prevented:', error);
            });
        }
        updateMusicButton();
    });

    function updateMusicButton() {
        const musicText = musicToggle.querySelector('.music-text');
        const musicBtn = musicToggle;
        
        if (isPlaying) {
            musicText.textContent = 'Pause Music';
            musicBtn.classList.add('playing');
        } else {
            musicText.textContent = 'Play Music';
            musicBtn.classList.remove('playing');
        }
    }

    // Volume control
    volumeSlider.addEventListener('input', function() {
        backgroundMusic.volume = this.value / 100;
    });

    // Set initial volume
    backgroundMusic.volume = 0.5;

    // Auto-play music function
    function playBackgroundMusic() {
        console.log('Trying to play music...');
        backgroundMusic.play().then(() => {
            console.log('Music started successfully!');
            isPlaying = true;
            updateMusicButton();
        }).catch(error => {
            console.log('Music play failed:', error);
            alert('Musik ga bisa play: ' + error.message);
        });
    }

    // Initialize main features after welcome
    function initializeMainFeatures() {
        // Smooth scrolling for navigation links
        const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Fade in animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all sections for fade-in effect
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('fade-in');
        observer.observe(section);
    });

    // Photo gallery modal effect
    setTimeout(() => {
        const photoCards = document.querySelectorAll('.photo-card');
        console.log('Found photo cards:', photoCards.length);
        
        photoCards.forEach(card => {
            card.addEventListener('click', function() {
                console.log('Photo card clicked!');
                const img = this.querySelector('img');
                const message = this.dataset.message;
                const date = this.dataset.date;
                const location = this.dataset.location;
                const title = this.querySelector('h3').textContent;
                
                createPhotoModal(img.src, title, message, date, location);
            });
        });
    }, 1000);
    }
});

// Create photo modal with story
function createPhotoModal(src, title, message, date, location) {
    const modal = document.createElement('div');
    modal.className = 'photo-modal';
    modal.innerHTML = `
        <div class="photo-modal-content">
            <button class="photo-modal-close">&times;</button>
            <img src="${src}" alt="${title}">
            <div class="photo-modal-info">
                <div class="photo-modal-date">${date} • ${location}</div>
                <h3>${title}</h3>
                <p class="photo-modal-message" id="typewriter-text"></p>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Start typewriter animation after a short delay
    setTimeout(() => {
        startTypewriter('typewriter-text', message, 30);
    }, 500);
    
    // Close modal when clicking close button or outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal || e.target.className === 'photo-modal-close') {
            document.body.removeChild(modal);
        }
    });
    
    // Close with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && document.querySelector('.photo-modal')) {
            const openModal = document.querySelector('.photo-modal');
            if (openModal) {
                document.body.removeChild(openModal);
            }
        }
    });
}

// Typewriter animation function
function startTypewriter(elementId, text, speed = 50) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    let i = 0;
    element.innerHTML = '<span class="typewriter-cursor"></span>';
    
    function typeChar() {
        if (i < text.length) {
            const currentText = text.substring(0, i + 1);
            element.innerHTML = currentText + '<span class="typewriter-cursor"></span>';
            i++;
            setTimeout(typeChar, speed);
        } else {
            // Remove cursor after typing is complete
            setTimeout(() => {
                element.innerHTML = text;
            }, 1000);
        }
    }
    
    typeChar();
}

// Add typing effect to hero text
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
window.addEventListener('load', function() {
    const heroTitle = document.querySelector('#hero h1');
    const originalText = heroTitle.textContent;
    
    setTimeout(() => {
        typeWriter(heroTitle, originalText, 100);
    }, 500);
});