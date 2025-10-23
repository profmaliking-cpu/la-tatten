// Main JavaScript for Smoking Cessation Program

document.addEventListener('DOMContentLoaded', function() {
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

    // Mobile menu toggle
    const createMobileMenu = () => {
        const header = document.querySelector('header');
        if (!header) return;

        // Create mobile menu button if it doesn't exist
        if (!document.querySelector('.mobile-menu-btn')) {
            const nav = document.querySelector('nav');
            const mobileBtn = document.createElement('button');
            mobileBtn.classList.add('mobile-menu-btn');
            mobileBtn.innerHTML = '<i class="fas fa-bars"></i>';
            mobileBtn.setAttribute('aria-label', 'قائمة');
            
            // Insert before nav
            header.querySelector('.header-container').insertBefore(mobileBtn, nav);
            
            // Add click event
            mobileBtn.addEventListener('click', function() {
                nav.classList.toggle('active');
                this.innerHTML = nav.classList.contains('active') 
                    ? '<i class="fas fa-times"></i>' 
                    : '<i class="fas fa-bars"></i>';
            });
            
            // Add styles
            const style = document.createElement('style');
            style.textContent = `
                @media (max-width: 768px) {
                    nav {
                        display: none;
                        width: 100%;
                    }
                    nav.active {
                        display: block;
                    }
                    nav ul {
                        flex-direction: column;
                        align-items: center;
                    }
                    nav ul li {
                        margin: 10px 0;
                    }
                    .mobile-menu-btn {
                        display: block;
                        background: none;
                        border: none;
                        color: white;
                        font-size: 1.5rem;
                        cursor: pointer;
                    }
                }
                @media (min-width: 769px) {
                    .mobile-menu-btn {
                        display: none;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    };

    // Initialize mobile menu
    createMobileMenu();

    // Quiz functionality
    const initializeQuizzes = () => {
        const quizContainers = document.querySelectorAll('.quiz-container');
        
        quizContainers.forEach(container => {
            const options = container.querySelectorAll('.quiz-option');
            const submitBtn = container.querySelector('.quiz-submit');
            const resultDiv = container.querySelector('.quiz-result');
            
            if (!options.length || !submitBtn || !resultDiv) return;
            
            options.forEach(option => {
                option.addEventListener('click', function() {
                    // Remove selected class from all options
                    options.forEach(opt => opt.classList.remove('selected'));
                    // Add selected class to clicked option
                    this.classList.add('selected');
                });
            });
            
            submitBtn.addEventListener('click', function() {
                const selectedOption = container.querySelector('.quiz-option.selected');
                if (!selectedOption) {
                    resultDiv.textContent = 'الرجاء اختيار إجابة';
                    resultDiv.className = 'quiz-result quiz-warning';
                    return;
                }
                
                const isCorrect = selectedOption.dataset.correct === 'true';
                
                if (isCorrect) {
                    resultDiv.textContent = 'إجابة صحيحة! ' + selectedOption.dataset.feedback;
                    resultDiv.className = 'quiz-result quiz-correct';
                } else {
                    resultDiv.textContent = 'إجابة خاطئة. ' + selectedOption.dataset.feedback;
                    resultDiv.className = 'quiz-result quiz-incorrect';
                }
                
                resultDiv.style.display = 'block';
            });
        });
    };

    // Goal tracker functionality
    const initializeGoalTracker = () => {
        const goalTracker = document.querySelector('.goal-tracker');
        if (!goalTracker) return;
        
        const progressBar = goalTracker.querySelector('.progress-bar-fill');
        const daysCounter = goalTracker.querySelector('.days-counter');
        const calendar = goalTracker.querySelector('.calendar');
        const addDayBtn = goalTracker.querySelector('.add-day-btn');
        
        if (!progressBar || !daysCounter || !calendar || !addDayBtn) return;
        
        // Load saved data from localStorage
        let smokeFreeData = JSON.parse(localStorage.getItem('smokeFreeData')) || {
            days: 0,
            dates: []
        };
        
        // Update UI with saved data
        const updateUI = () => {
            // Update days counter
            daysCounter.textContent = smokeFreeData.days;
            
            // Update progress bar (assuming 30 days goal)
            const progress = Math.min((smokeFreeData.days / 30) * 100, 100);
            progressBar.style.width = progress + '%';
            
            // Update calendar
            if (calendar) {
                calendar.innerHTML = '';
                
                // Create last 30 days calendar
                const today = new Date();
                for (let i = 29; i >= 0; i--) {
                    const date = new Date();
                    date.setDate(today.getDate() - i);
                    
                    const dateStr = date.toISOString().split('T')[0];
                    const isSmokeFree = smokeFreeData.dates.includes(dateStr);
                    
                    const dayEl = document.createElement('div');
                    dayEl.classList.add('calendar-day');
                    if (isSmokeFree) {
                        dayEl.classList.add('smoke-free');
                    }
                    
                    dayEl.textContent = date.getDate();
                    dayEl.title = dateStr;
                    
                    calendar.appendChild(dayEl);
                }
            }
        };
        
        updateUI();
        
        // Add smoke-free day
        addDayBtn.addEventListener('click', function() {
            const today = new Date().toISOString().split('T')[0];
            
            // Check if today is already marked
            if (!smokeFreeData.dates.includes(today)) {
                smokeFreeData.days++;
                smokeFreeData.dates.push(today);
                
                // Save to localStorage
                localStorage.setItem('smokeFreeData', JSON.stringify(smokeFreeData));
                
                // Update UI
                updateUI();
            } else {
                alert('لقد سجلت بالفعل اليوم كيوم خالٍ من التدخين!');
            }
        });
        
        // Allow clicking on calendar days to toggle smoke-free status
        calendar.addEventListener('click', function(e) {
            if (e.target.classList.contains('calendar-day')) {
                const dateStr = e.target.title;
                
                if (dateStr) {
                    const index = smokeFreeData.dates.indexOf(dateStr);
                    
                    if (index === -1) {
                        // Add date
                        smokeFreeData.dates.push(dateStr);
                        smokeFreeData.days++;
                    } else {
                        // Remove date
                        smokeFreeData.dates.splice(index, 1);
                        smokeFreeData.days--;
                    }
                    
                    // Save to localStorage
                    localStorage.setItem('smokeFreeData', JSON.stringify(smokeFreeData));
                    
                    // Update UI
                    updateUI();
                }
            }
        });
    };

    // Scenario functionality
    const initializeScenarios = () => {
        const scenarioContainers = document.querySelectorAll('.scenario-container');
        
        scenarioContainers.forEach(container => {
            const options = container.querySelectorAll('.scenario-option');
            const feedback = container.querySelector('.scenario-feedback');
            
            if (!options.length || !feedback) return;
            
            options.forEach(option => {
                option.addEventListener('click', function() {
                    const feedbackText = this.dataset.feedback;
                    const isGood = this.dataset.type === 'good';
                    
                    feedback.textContent = feedbackText;
                    feedback.className = 'scenario-feedback ' + (isGood ? 'good' : 'bad');
                    feedback.style.display = 'block';
                    
                    // Highlight selected option
                    options.forEach(opt => opt.classList.remove('selected'));
                    this.classList.add('selected');
                });
            });
        });
    };

    // Initialize components if they exist on the page
    if (document.querySelector('.quiz-container')) {
        initializeQuizzes();
    }
    
    if (document.querySelector('.goal-tracker')) {
        initializeGoalTracker();
    }
    
    if (document.querySelector('.scenario-container')) {
        initializeScenarios();
    }

    // Animated counter for stats section
    const animateCounters = () => {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        statNumbers.forEach(stat => {
            const target = parseFloat(stat.textContent.replace(/,/g, '').replace(/\+/g, ''));
            const hasPlus = stat.textContent.includes('+');
            const duration = 2000; // 2 seconds
            const frameDuration = 1000 / 60; // 60fps
            const totalFrames = Math.round(duration / frameDuration);
            let frame = 0;
            
            // Start value at 0
            stat.textContent = '0';
            
            // Animate
            const counter = setInterval(() => {
                frame++;
                
                // Calculate current count
                const progress = frame / totalFrames;
                const currentCount = Math.round(target * progress);
                
                // Update display
                stat.textContent = currentCount.toLocaleString() + (hasPlus ? '+' : '');
                
                // Check if complete
                if (frame === totalFrames) {
                    clearInterval(counter);
                }
            }, frameDuration);
        });
    };

    // Intersection Observer for stats animation
    if (document.querySelector('.stats')) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(document.querySelector('.stats'));
    }
});
