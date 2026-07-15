document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // MOBILE NAVIGATION
    // ==========================================================================
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
        });

        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('open');
                navMenu.classList.remove('open');
            });
        });
    }

    // ==========================================================================
    // TYPEWRITER EFFECT
    // ==========================================================================
    const typewriter = document.getElementById('typewriter');
    const words = ["uncover business insights", "build interactive dashboards", "write optimized SQL", "tell stories with data"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typewriter.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Speed up when erasing
        } else {
            typewriter.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120; // Normal typing speed
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingSpeed = 2000; // Hold word at completion
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Small delay before typing next word
        }

        setTimeout(type, typingSpeed);
    }

    if (typewriter) {
        type();
    }

    // ==========================================================================
    // INTERACTIVE CANVAS PARTICLES
    // ==========================================================================
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');

    let particles = [];
    const maxParticles = 60;
    const connectionDistance = 120;
    let mouse = { x: null, y: null, radius: 150 };

    // Setup canvas size
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Mouse events
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    // Particle constructor
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = Math.random() * 2 + 1;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            // Bounce on boundaries
            if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
            if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;

            // Move slightly away from mouse
            if (mouse.x && mouse.y) {
                let dx = this.x - mouse.x;
                let dy = this.y - mouse.y;
                let dist = Math.hypot(dx, dy);
                if (dist < mouse.radius) {
                    let force = (mouse.radius - dist) / mouse.radius;
                    let angle = Math.atan2(dy, dx);
                    this.x += Math.cos(angle) * force * 2;
                    this.y += Math.sin(angle) * force * 2;
                }
            }
        }

        draw() {
            ctx.fillStyle = 'rgba(190, 100%, 50%, 0.4)';
            ctx.fillStyle = 'hsla(190, 100%, 50%, 0.3)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
    }

    // Draw lines connecting particles
    function connectParticles() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                let dx = particles[i].x - particles[j].x;
                let dy = particles[i].y - particles[j].y;
                let dist = Math.hypot(dx, dy);

                if (dist < connectionDistance) {
                    let opacity = (1 - dist / connectionDistance) * 0.15;
                    
                    // Create dynamic linear gradient between the two particles
                    let grad = ctx.createLinearGradient(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                    grad.addColorStop(0, `hsla(190, 100%, 50%, ${opacity})`);
                    grad.addColorStop(1, `hsla(265, 95%, 65%, ${opacity})`);
                    
                    ctx.strokeStyle = grad;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }

            // Connect to mouse
            if (mouse.x && mouse.y) {
                let dx = particles[i].x - mouse.x;
                let dy = particles[i].y - mouse.y;
                let dist = Math.hypot(dx, dy);

                if (dist < mouse.radius) {
                    let opacity = (1 - dist / mouse.radius) * 0.25;
                    
                    // Create linear gradient between particle and mouse cursor position
                    let gradMouse = ctx.createLinearGradient(particles[i].x, particles[i].y, mouse.x, mouse.y);
                    gradMouse.addColorStop(0, `hsla(190, 100%, 50%, ${opacity})`);
                    gradMouse.addColorStop(1, `hsla(265, 95%, 65%, ${opacity})`);
                    
                    ctx.strokeStyle = gradMouse;
                    ctx.lineWidth = 1.2;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
            }
        }
    }

    // Animation Loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        
        connectParticles();
        requestAnimationFrame(animate);
    }
    animate();

    // ==========================================================================
    // SCROLL REVEAL & SKILLS ANIMATION
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const skillCharts = document.querySelectorAll('.skill-chart');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');

                if (entry.target.id === 'skills' || entry.target.closest('#skills')) {
                    animateSkillCharts();
                }

                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    function animateSkillCharts() {
        skillCharts.forEach(chart => {
            if (chart.dataset.animated === 'true') return;
            chart.dataset.animated = 'true';

            const target = Number(chart.dataset.target || 0);
            const progressCircle = chart.querySelector('.skill-ring-progress');
            const percentLabel = chart.querySelector('.skill-percent');

            if (progressCircle) {
                progressCircle.style.strokeDashoffset = String(100 - target);
            }

            if (percentLabel) {
                const duration = 1300;
                const startTime = performance.now();

                const updateCount = (now) => {
                    const elapsed = Math.min(now - startTime, duration);
                    const progress = elapsed / duration;
                    const currentValue = Math.floor(progress * target);
                    percentLabel.textContent = `${currentValue}%`;

                    if (elapsed < duration) {
                        requestAnimationFrame(updateCount);
                    } else {
                        percentLabel.textContent = `${target}%`;
                    }
                };

                requestAnimationFrame(updateCount);
            }
        });
    }

    // ==========================================================================
    // ACTIVE NAVIGATION LINKS ON SCROLL
    // ==========================================================================
    const sections = document.querySelectorAll('section');
    
    const activeSectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.5 // Section is considered active when 50% is visible
    });

    sections.forEach(sec => {
        activeSectionObserver.observe(sec);
    });

    // ==========================================================================
    // CONTACT FORM VALIDATION & INTERACTIVE SIMULATION
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const formSubmit = document.getElementById('form-submit');
    const formFeedback = document.getElementById('form-feedback');

    if (contactForm && formSubmit && formFeedback) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            // Clear previous feedback
            formFeedback.className = 'form-feedback';
            formFeedback.textContent = '';

            // Simple client-side validation
            if (!name || !email || !message) {
                showFeedback('Please fill out all fields.', 'error');
                return;
            }

            if (!validateEmail(email)) {
                showFeedback('Please provide a valid email address.', 'error');
                return;
            }

            // Simulate form submission
            setSubmitState(true);

            setTimeout(() => {
                setSubmitState(false);
                showFeedback('Thank you, Sathish will get back to you shortly!', 'success');
                contactForm.reset();
            }, 1800);
        });
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function showFeedback(msg, type) {
        formFeedback.textContent = msg;
        formFeedback.classList.add('active', type);
        
        // Auto scroll feedback into view if needed
        formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function setSubmitState(isLoading) {
        if (isLoading) {
            formSubmit.disabled = true;
            formSubmit.querySelector('span').textContent = 'Sending Message...';
            formSubmit.querySelector('svg').style.animation = 'blink 0.8s infinite';
        } else {
            formSubmit.disabled = false;
            formSubmit.querySelector('span').textContent = 'Send Message';
            formSubmit.querySelector('svg').style.animation = 'none';
        }
    }

    // ==========================================================================
    // SCROLL PROGRESS INDICATOR
    // ==========================================================================
    const scrollBar = document.getElementById('scroll-bar');
    if (scrollBar) {
        window.addEventListener('scroll', () => {
            const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
            scrollBar.style.width = scrolled + '%';
        });
    }

    // ==========================================================================
    // MAGNETIC MOUSE TRAIL CURSOR
    // ==========================================================================
    const mouseTrail = document.getElementById('mouse-trail');
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

    if (mouseTrail && !isTouchDevice) {
        let mouseX = -100;
        let mouseY = -100;
        let trailX = -100;
        let trailY = -100;
        const speed = 0.15; // LERP speed

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function updateTrail() {
            // LERP interpolation
            trailX += (mouseX - trailX) * speed;
            trailY += (mouseY - trailY) * speed;

            mouseTrail.style.left = `${trailX}px`;
            mouseTrail.style.top = `${trailY}px`;

            requestAnimationFrame(updateTrail);
        }
        updateTrail();

        // Magnetic state expansions on hover
        const interactiveSelector = 'a, button, .btn, .tilt-element, .social-btn, .project-link';
        
        document.body.addEventListener('mouseover', (e) => {
            if (e.target.closest(interactiveSelector)) {
                mouseTrail.classList.add('active');
            }
        });

        document.body.addEventListener('mouseout', (e) => {
            if (!e.target.closest(interactiveSelector) || (e.relatedTarget && !e.relatedTarget.closest(interactiveSelector))) {
                mouseTrail.classList.remove('active');
            }
        });
    }

    // ==========================================================================
    // 3D CARD TILT & GLARE REFLECTION
    // ==========================================================================
    const tiltElements = document.querySelectorAll('.tilt-element');
    if (tiltElements.length > 0 && !isTouchDevice) {
        tiltElements.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const deltaX = x - centerX;
                const deltaY = y - centerY;
                
                const percentX = deltaX / centerX;
                const percentY = deltaY / centerY;
                
                const maxRotation = 12; // Maximum rotation in degrees
                
                const rotateX = (-percentY * maxRotation).toFixed(2);
                const rotateY = (percentX * maxRotation).toFixed(2);
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
                card.style.setProperty('--glare-x', `${(x / rect.width * 100).toFixed(2)}%`);
                card.style.setProperty('--glare-y', `${(y / rect.height * 100).toFixed(2)}%`);
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
                card.style.setProperty('--glare-x', '50%');
                card.style.setProperty('--glare-y', '50%');
            });
        });
    }
});
