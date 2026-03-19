/**
 * DesignConnect Animation Logic
 * Vanta.js 3D Background & GSAP Brutalism
 */

document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Initialize Vanta.Dots 3D Interaction Background
    // Replaced the network line effect with a sleek 3D architectural dot grid matrix
    if (typeof VANTA !== 'undefined') {
        window.vantaEffect = VANTA.DOTS({
            el: "#vanta-bg",
            mouseControls: true,
            touchControls: true,
            gyroControls: true,
            minHeight: 200.00,
            minWidth: 200.00,
            scale: 1.00,
            scaleMobile: 1.00,
            color: 0xff4a00,      // Vibrant Brutalist Orange/Red
            color2: 0x555555,     // Muted gray
            backgroundColor: 0x000000, 
            size: 3.50,           // Thicker geometric point size
            spacing: 35.00,       // Distance between nodes creating pattern
            showLines: false      // Clean disconnected constellation pattern
        });
    }

    // 2. Navbar handling
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // 3. GSAP Animations Setup
    gsap.registerPlugin(ScrollTrigger);

    // Hero Stagger Intro
    const introElements = document.querySelectorAll('.stagger-text');
    gsap.fromTo(introElements, 
        { y: 50, opacity: 0 }, 
        { 
            y: 0, 
            opacity: 1, 
            duration: 1.2, 
            stagger: 0.15, 
            ease: "expo.out", 
            delay: 0.2 
        }
    );

    // Fade-up blocks on scroll
    const fadeUps = document.querySelectorAll('.fade-up');
    fadeUps.forEach(el => {
        gsap.fromTo(el, 
            { y: 60, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "expo.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%", // Triggers when 85% into viewport
                    toggleActions: "play none none none"
                }
            }
        );
    });

    // 4. Counter Animation logic with GSAP (for Hero Stats)
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const obj = { val: 0 };
        
        gsap.to(obj, {
            val: target,
            duration: 2.5,
            ease: "power2.out",
            delay: 1,
            onUpdate: function() {
                // Add commas for large numbers
                counter.innerText = Math.floor(obj.val).toLocaleString();
            }
        });
    });

    // Prevent default anchor behaviours for mocked links
    document.querySelectorAll('a[href="#"]').forEach(a => {
        a.addEventListener('click', e => e.preventDefault());
    });
});
