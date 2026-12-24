// --------------- Open / close the menu ---------------
const navMenu = document.getElementById('myNavMenu')

function myMenuFunction(){
    navMenu.classList.toggle('responsive')
}

// --------------- Header shadow while scrolling ---------------
const header = document.getElementById('header')

function headerShadow(){
    header.style.height = '70px'
    header.style.lineHeight = '70px'
    header.style.boxShadow = window.scrollY > 50 ? '0 1px 6px rgba(0, 0, 0, 0.1)' : 'none'
}

window.addEventListener('scroll', headerShadow)

// --------------- Scroll animations ---------------
const sr = ScrollReveal({
    origin: 'top',
    distance: '80px',
    duration: 2000,
    reset: true
})

// Slide in from the top
sr.reveal('.featured-text-card, .top-header')
sr.reveal('.featured-name', {delay: 100})
sr.reveal('.featured-text-info, .featured-text-btn, .social-icons', {delay: 200})
sr.reveal('.featured-image', {delay: 300})

// Slide in one after another
sr.reveal('.experience-box', {interval: 200})
sr.reveal('.project-box', {interval: 200})
sr.reveal('.note-box', {interval: 200})

// Slide in from the left
sr.reveal('.publication-info, .education-info, .contact-info, .certificate-info', {origin: 'left', delay: 100})

// Slide in from the right
sr.reveal('.about-info, .skills-box, .award-info', {origin: 'right', delay: 100})

// --------------- Highlight the current menu item ---------------
const sections = document.querySelectorAll('section[id]')
const navLinks = document.querySelectorAll('.nav-link')

function scrollActive(){
    let currentId = 'home'

    sections.forEach(section => {
        if(section.getBoundingClientRect().top <= 150){
            currentId = section.id
        }
    })

    navLinks.forEach(link => {
        link.classList.toggle('active-link', link.getAttribute('href') === '#' + currentId)
    })
}

window.addEventListener('scroll', scrollActive)
scrollActive()
