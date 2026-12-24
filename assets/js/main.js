// -------------------- Navigation bar function -----------------
function myMenuFunction(){
    var menuBtn = document.getElementById("myNavMenu")

    if(menuBtn.className === "nav-menu"){

        menuBtn.className += " responsive";

    }else{
        menuBtn.className = "nav-menu";
    }
}

// ------------------- Add Shadow on nagivation bar while scrolling -----------
window.onscroll = function(){headerShadow()};

function headerShadow(){
    const navHeader = document.getElementById("header");

    if(document.body.scrollTop > 50 || document.documentElement.scrollTop > 50){
        navHeader.style.boxShadow = "0 1px 6px rgba(0, 0, 0, 0.1)";
        navHeader.style.height = "70px";
        navHeader.style.lineHeight = "70px";
    }else{
        navHeader.style.boxShadow = "none";
        navHeader.style.height = "70px";
        navHeader.style.lineHeight = "70px";
    }
}

// --------------- Scroll Reveal Animation ----------------
const sr = ScrollReveal({
    origin : 'top',
    distance : '80px',
    duration : 2000,
    reset : true
})

// ------------- Home -------------------
sr.reveal('.featured-text-card', {})
sr.reveal('.featured-name', {delay : 100})
sr.reveal('.featured-text-info', {delay : 200})
sr.reveal('.featured-text-btn', {delay : 200})
sr.reveal('.social-icons', {delay : 200})
sr.reveal('.featured-image', {delay : 300})

// ----------- Experice Box ---------------
sr.reveal('.experience-box', {interval : 200})

// ----------- Project Box ----------------
sr.reveal('.project-box', {interval : 200})

// ----------- Note Box ----------------
sr.reveal('.note-box', {interval : 200})

// ----------- Headings ------------------
sr.reveal('.top-header', {})

// ----------- About info & Contact info ---------------
const srLeft = ScrollReveal({
    origin : 'left',
    distance : '80px',
    duration : 2000,
    reset : true
})

srLeft.reveal('.publication-info', {delay : 100})
srLeft.reveal('.education-info', {delay : 100})
srLeft.reveal('.contact-info', {delay : 100})
srLeft.reveal('.certificate-info', {delay : 100})

// ------------ Skills & Form Box --------------
const srRight = ScrollReveal({
    origin : 'right',
    distance : '80px',
    duration : 2000,
    reset : true
})

srRight.reveal('.about-info', {delay : 100})
srRight.reveal('.skills-box', {delay : 100})
srRight.reveal('.award-info', {delay : 100})

// --------------- Change Active Link --------------
const sections = document.querySelectorAll('section[id]')
const navLinks = document.querySelectorAll('.nav-menu .nav-link')

function scrollActive(){
    let currentId = 'home';

    sections.forEach(section => {
        if(section.getBoundingClientRect().top <= 150){
            currentId = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle('active-link', link.getAttribute('href') === '#' + currentId);
    });
}

window.addEventListener('scroll', scrollActive)
scrollActive()