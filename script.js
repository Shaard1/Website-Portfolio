// =========================
// SMOOTH SCROLL NAVIGATION
// =========================
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const targetId = this.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});


// =========================
// HERO INTRO SEQUENCE
// =========================
window.addEventListener("load", () => {

    const hi = document.getElementById("hiText");
    const name = document.getElementById("nameText");
    const subtitle = document.getElementById("subtitle");
    const navbar = document.getElementById("navbar");
    const mainContent = document.getElementById("mainContent");
    const video = document.getElementById("heroVideo");
    const scrollIndicator = document.getElementById("scrollIndicator");

    // Show intro text sequence
    setTimeout(() => hi?.classList.add("active"), 800);
    setTimeout(() => name?.classList.add("active"), 1500);
    setTimeout(() => subtitle?.classList.add("active"), 2200);
    setTimeout(() => scrollIndicator?.classList.add("active"), 2500);

    // Reveal main UI
    setTimeout(() => {

        navbar?.classList.remove("hidden");
        mainContent?.classList.remove("hidden");

        navbar?.classList.add("fade-in");
        mainContent?.classList.add("fade-in");

        video?.classList.add("show");
        video?.play();

        name?.classList.add("cursor-active");

        document.body.style.overflow = "auto";

    }, 3000);
});


// =========================
// GLOBAL SCROLL REVEAL
// =========================
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, { threshold: 0.15 });

revealElements.forEach(el => revealObserver.observe(el));


// =========================
// SKILLS SECTION VIDEO TRIGGER
// =========================
const skillsSection = document.querySelector("#skills");

if (skillsSection) {
    const skillsObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillsSection.classList.add("reveal-active");
            }
        });
    }, { threshold: 0.3 });

    skillsObserver.observe(skillsSection);
}


// =========================
// MOUSE PARALLAX EFFECT (SKILLS)
// =========================
const sectionContent = document.querySelector("#skills .section-content");

document.addEventListener("mousemove", (e) => {

    if (!sectionContent) return;
    if (window.innerWidth <= 480) return;

    const x = (window.innerWidth / 2 - e.clientX) / 40;
    const y = (window.innerHeight / 2 - e.clientY) / 40;

    sectionContent.style.transform = `translate(${-x}px, ${-y}px)`;
});


// =========================
// STAT COUNTER ANIMATION (ABOUT)
// =========================
const counters = document.querySelectorAll(".stat-number");
let countersStarted = false;

const startCounter = (counter) => {
    const target = +counter.getAttribute("data-target");
    let count = 0;
    const duration = 1200; // total animation time
    const startTime = performance.now();

    const update = (currentTime) => {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        counter.innerText = Math.floor(progress * target);

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            counter.innerText = target;
        }
    };

    requestAnimationFrame(update);
};

const aboutSection = document.querySelector("#about");

if (aboutSection) {
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersStarted) {
                counters.forEach(counter => startCounter(counter));
                countersStarted = true; // prevent restart
            }
        });
    }, { threshold: 0.5 });

    counterObserver.observe(aboutSection);
}
