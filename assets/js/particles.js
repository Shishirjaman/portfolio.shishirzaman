// --------------- Purple floating particles ---------------
// They live behind the page and fade out before they reach any text, box or picture.
(function(){
    // Settings you can change
    const COLOR = '110, 87, 224'   // same purple as the site
    const MAX_COUNT = 110          // most particles on a big screen
    const SPEED = 0.25             // how fast they float
    const CLEAR = 10               // px around text and boxes that always stays empty
    const FADE = 40                // px over which a particle fades in
    const MOUSE_RADIUS = 130       // px around the cursor that pushes particles away

    const canvas = document.getElementById('particles')
    if(!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = canvas.getContext('2d')
    const mouse = {x: -9999, y: -9999}
    let width, height, particles = []

    // Whole boxes to stay away from
    const boxes = document.querySelectorAll(
        '#header, .image, .btn, .icon, .scroll-btn, .skills-box, .about-info, .publication-info, ' +
        '.experience-box, .education-info, .award-info, .certificate-info, .project-box, ' +
        '.contact-info, .note-box, footer'
    )

    // Text that sits directly on the page: only the words count, not the empty space beside them
    const texts = [...document.querySelectorAll(
        '.featured-text-card, .featured-name, .featured-text-info, .top-header h1'
    )].map(element => {
        const range = document.createRange()
        range.selectNodeContents(element)
        return range
    })

    function createParticle(){
        const angle = Math.random() * Math.PI * 2
        return {
            x: Math.random() * width,
            y: Math.random() * height,
            driftX: Math.cos(angle) * SPEED,
            driftY: Math.sin(angle) * SPEED,
            pushX: 0,
            pushY: 0,
            size: 1 + Math.random() * 1.6,
            alpha: 0.35 + Math.random() * 0.5
        }
    }

    function resize(){
        const ratio = Math.min(window.devicePixelRatio || 1, 2)
        width = canvas.clientWidth
        height = canvas.clientHeight
        canvas.width = width * ratio
        canvas.height = height * ratio
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0)

        const count = Math.min(MAX_COUNT, Math.round(width * height / 9000))
        while(particles.length < count) particles.push(createParticle())
        particles.length = count
    }

    // Everything on screen right now that must not be covered
    function getObstacles(){
        return [...boxes, ...texts]
            .map(item => item.getBoundingClientRect())
            .filter(r => r.width && r.bottom > -60 && r.top < height + 60)
    }

    // 0 = hidden (touching something), 1 = fully visible (in empty space)
    function visibility(p, obstacles){
        let nearest = Infinity
        for(const r of obstacles){
            const dx = Math.max(r.left - p.x, 0, p.x - r.right)
            const dy = Math.max(r.top - p.y, 0, p.y - r.bottom)
            nearest = Math.min(nearest, Math.hypot(dx, dy))
        }
        return Math.min(Math.max((nearest - CLEAR) / FADE, 0), 1)
    }

    function move(p){
        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const distance = Math.hypot(dx, dy) || 1
        if(distance < MOUSE_RADIUS){
            const force = (1 - distance / MOUSE_RADIUS) * 0.35
            p.pushX += dx / distance * force
            p.pushY += dy / distance * force
        }
        p.pushX *= 0.94
        p.pushY *= 0.94
        p.x = (p.x + p.driftX + p.pushX + width) % width
        p.y = (p.y + p.driftY + p.pushY + height) % height
    }

    function draw(){
        const obstacles = getObstacles()
        ctx.clearRect(0, 0, width, height)
        for(const p of particles){
            move(p)
            const alpha = p.alpha * visibility(p, obstacles)
            if(alpha < 0.01) continue
            ctx.fillStyle = `rgba(${COLOR}, ${alpha})`
            ctx.beginPath()
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
            ctx.fill()
        }
        requestAnimationFrame(draw)
    }

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', event => {
        mouse.x = event.clientX
        mouse.y = event.clientY
    })
    document.documentElement.addEventListener('mouseleave', () => {
        mouse.x = mouse.y = -9999
    })

    resize()
    draw()
})()
