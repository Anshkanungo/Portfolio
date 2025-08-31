// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    showLoadingScreen();
    setTimeout(() => {
        hideLoadingScreen();
        populatePortfolio();
        initializeNavigation();
        initializeAnimations();
    }, 2000);
});

// Loading Screen Functions
function showLoadingScreen() {
    document.getElementById('loading-screen').style.display = 'flex';
}

function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    loadingScreen.classList.add('hidden');
    setTimeout(() => {
        loadingScreen.style.display = 'none';
    }, 500);
}

// Main function to populate all portfolio data
function populatePortfolio() {
    populateHero();
    populateAbout();
    populateEducation();
    populateExperience();
    populateProjects();
    populateTestimonials();
    populatePublications();
    populateContact();
    populateFooter();
}

// Populate Hero Section
function populateHero() {
    const { personalInfo } = resumeData;
    
    document.getElementById('profile-photo').src = personalInfo.profilePhoto;
    document.getElementById('profile-photo').alt = `${personalInfo.name} - Profile Photo`;
    document.getElementById('hero-name').textContent = personalInfo.name;
    document.getElementById('hero-title').textContent = personalInfo.title;
    document.getElementById('hero-summary').textContent = personalInfo.summary;
    document.getElementById('availability-status').textContent = personalInfo.availability;
    document.getElementById('years-experience').textContent = personalInfo.yearsOfExperience;
    
    // Update CTA buttons
    document.getElementById('email-cta').href = `mailto:${personalInfo.email}?subject=Hi Ansh, I'd like to discuss opportunities&body=Hi Ansh,%0D%0A%0D%0AI came across your portfolio and would love to discuss potential opportunities.%0D%0A%0D%0ABest regards,`;
    
    // Handle resume download
    const resumeBtn = document.getElementById('resume-download');
    if (personalInfo.resumeFile) {
        resumeBtn.href = personalInfo.resumeFile;
        resumeBtn.download = `${personalInfo.name.replace(' ', '_')}_Resume.pdf`;
    } else {
        // Fallback to LinkedIn PDF if no local file
        resumeBtn.href = personalInfo.linkedin + '/overlay/1753175652829/single-media-viewer/?profileId=ACoAACzk5sABa1_kSLPV6oG2Enz26HKeUn0-O5M';
        resumeBtn.target = '_blank';
        resumeBtn.removeAttribute('download');
    }
    
    // Update social links
    document.getElementById('linkedin-link').href = personalInfo.linkedin;
    document.getElementById('github-link').href = personalInfo.github;
    document.getElementById('email-link').href = `mailto:${personalInfo.email}`;
}

// Populate About Section
function populateAbout() {
    const { personalInfo, skills } = resumeData;
    
    document.getElementById('about-description').textContent = personalInfo.summary;
    
    // Populate skills
    const skillsGrid = document.getElementById('skills-grid');
    skillsGrid.innerHTML = '';
    
    const skillCategories = [
        { name: 'Languages', items: skills.languages },
        { name: 'Frameworks & Libraries', items: skills.frameworks },
        { name: 'Databases & Storage', items: skills.databases },
        { name: 'Cloud & Big Data', items: skills.cloud },
        { name: 'AI/ML Technologies', items: skills.aiml },
        { name: 'Data & Analytics', items: skills.analytics }
    ];
    
    skillCategories.forEach(category => {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'skill-category';
        
        categoryDiv.innerHTML = `
            <h4>${category.name}</h4>
            <div class="skill-tags">
                ${category.items.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
            </div>
        `;
        
        skillsGrid.appendChild(categoryDiv);
    });
}

// Populate Education Section
function populateEducation() {
    const { education } = resumeData;
    const timeline = document.getElementById('education-timeline');
    timeline.innerHTML = '';
    
    education.forEach(edu => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        
        timelineItem.innerHTML = `
            <div class="timeline-content">
                <h3>${edu.degree}</h3>
                <div class="company">${edu.institution}</div>
                <div class="period">${edu.period} ${edu.status ? `• ${edu.status}` : ''}</div>
                <p>${edu.location} ${edu.grade ? `• ${edu.grade}` : ''}</p>
            </div>
        `;
        
        timeline.appendChild(timelineItem);
    });
}

// Populate Experience Section
function populateExperience() {
    const { experience } = resumeData;
    const timeline = document.getElementById('experience-timeline');
    timeline.innerHTML = '';
    
    experience.forEach(exp => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        
        timelineItem.innerHTML = `
            <div class="timeline-content">
                <h3>${exp.title}</h3>
                <div class="company">${exp.company}</div>
                <div class="period">${exp.period} • ${exp.location}</div>
                <ul>
                    ${exp.responsibilities.map(resp => `<li>${resp}</li>`).join('')}
                </ul>
            </div>
        `;
        
        timeline.appendChild(timelineItem);
    });
}

// Populate Projects Section
function populateProjects() {
    const { projects } = resumeData;
    const projectsGrid = document.getElementById('projects-grid');
    projectsGrid.innerHTML = '';
    
    projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        
        projectCard.innerHTML = `
            <h3>${project.name}</h3>
            <div class="project-tech">
                ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
            </div>
            <div class="project-period">${project.period}</div>
            <div class="project-description">
                <ul>
                    ${project.description.map(desc => `<li>${desc}</li>`).join('')}
                </ul>
            </div>
        `;
        
        projectsGrid.appendChild(projectCard);
    });
}

// Populate Testimonials Section
function populateTestimonials() {
    const { testimonials } = resumeData;
    const testimonialsGrid = document.getElementById('testimonials-grid');
    testimonialsGrid.innerHTML = '';
    
    if (testimonials && testimonials.length > 0) {
        testimonials.forEach(testimonial => {
            const testimonialCard = document.createElement('div');
            testimonialCard.className = 'testimonial-card';
            
            // Get initials for avatar
            const initials = testimonial.name.split(' ').map(n => n[0]).join('');
            
            testimonialCard.innerHTML = `
                <div class="testimonial-text">${testimonial.testimonial}</div>
                <div class="testimonial-author">
                    <div class="author-avatar">${initials}</div>
                    <div class="author-info">
                        <h5>${testimonial.name}</h5>
                        <p>${testimonial.title}</p>
                        <small>${testimonial.company} • ${testimonial.relationship}</small>
                    </div>
                </div>
            `;
            
            testimonialsGrid.appendChild(testimonialCard);
        });
    }
}
function populatePublications() {
    const { publications } = resumeData;
    const publicationsList = document.getElementById('publications-list');
    publicationsList.innerHTML = '';
    
    publications.forEach(pub => {
        const publicationItem = document.createElement('div');
        publicationItem.className = 'publication-item';
        
        publicationItem.innerHTML = `
            <h3>${pub.title}</h3>
            <div class="publication-venue">${pub.venue}</div>
            <div class="publication-details">${pub.details} • ${pub.period}</div>
            <div class="publication-description">
                <ul>
                    ${pub.description.map(desc => `<li>${desc}</li>`).join('')}
                </ul>
            </div>
        `;
        
        publicationsList.appendChild(publicationItem);
    });
}

// Populate Contact Section
function populateContact() {
    const { personalInfo } = resumeData;
    
    document.getElementById('contact-email').textContent = personalInfo.email;
    document.getElementById('contact-location').textContent = personalInfo.location;
}

// Populate Footer
function populateFooter() {
    const { personalInfo } = resumeData;
    document.getElementById('footer-name').textContent = personalInfo.name;
}

// Initialize Navigation
function initializeNavigation() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Mobile menu toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
    
    // Highlight active navigation item on scroll
    window.addEventListener('scroll', highlightActiveNavItem);
}

// Highlight active navigation item based on scroll position
function highlightActiveNavItem() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Initialize animations and interactions
function initializeAnimations() {
    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.timeline-item, .project-card, .publication-item, .skill-category');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Contact form handling
    const contactForm = document.querySelector('.contact-form form');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;
        
        // Simple validation
        if (!name || !email || !message) {
            alert('Please fill in all fields.');
            return;
        }
        
        // Create mailto link with form data
        const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
        const mailtoLink = `mailto:${resumeData.personalInfo.email}?subject=${subject}&body=${body}`;
        
        // Open email client
        window.location.href = mailtoLink;
        
        // Show success message
        alert('Email client opened! Please send the message from your email application.');
        
        // Reset form
        this.reset();
    });
    
    // Add typing animation to hero title
    typeWriter();
}

// Typing animation for hero section
function typeWriter() {
    const heroTitle = document.getElementById('hero-title');
    const text = resumeData.personalInfo.title;
    let i = 0;
    
    heroTitle.textContent = '';
    
    function type() {
        if (i < text.length) {
            heroTitle.textContent += text.charAt(i);
            i++;
            setTimeout(type, 100);
        }
    }
    
    setTimeout(type, 1000);
}

// Add certificates section if needed
function addCertificatesSection() {
    const { certificates } = resumeData;
    
    if (certificates && certificates.length > 0) {
        // Create certificates section dynamically if needed
        const certificatesSection = document.createElement('section');
        certificatesSection.id = 'certificates';
        certificatesSection.className = 'certificates';
        certificatesSection.style.padding = '80px 0';
        certificatesSection.style.background = 'var(--white)';
        
        certificatesSection.innerHTML = `
            <div class="container">
                <h2 class="section-title">Certificates</h2>
                <div class="certificates-list">
                    ${certificates.map(cert => `
                        <div class="certificate-item">
                            <i class="fas fa-certificate"></i>
                            <span>${cert}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        
        // Insert before contact section
        const contactSection = document.getElementById('contact');
        contactSection.parentNode.insertBefore(certificatesSection, contactSection);
    }
}

// Add mobile menu styles
function addMobileMenuStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .nav-menu.active {
            display: flex;
            position: fixed;
            left: 0;
            top: 70px;
            flex-direction: column;
            background-color: rgba(255, 255, 255, 0.98);
            width: 100%;
            text-align: center;
            transition: 0.3s;
            box-shadow: 0 10px 27px rgba(0, 0, 0, 0.05);
            padding: 20px 0;
            gap: 20px;
        }
        
        .nav-toggle.active span:nth-child(2) {
            opacity: 0;
        }
        
        .nav-toggle.active span:nth-child(1) {
            transform: translateY(9px) rotate(45deg);
        }
        
        .nav-toggle.active span:nth-child(3) {
            transform: translateY(-9px) rotate(-45deg);
        }
        
        .nav-link.active {
            color: var(--primary-gold);
        }
        
        .certificates-list {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 20px;
        }
        
        .certificate-item {
            display: flex;
            align-items: center;
            gap: 15px;
            background: var(--light-gray);
            padding: 20px;
            border-radius: 10px;
            border-left: 4px solid var(--primary-gold);
        }
        
        .certificate-item i {
            color: var(--primary-gold);
            font-size: 1.2rem;
        }
    `;
    document.head.appendChild(style);
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    addMobileMenuStyles();
    addCertificatesSection();
});