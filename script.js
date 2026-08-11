const bg = document.getElementById('bg');
const navbar = document.getElementById('navigatipn');
let wakeTimer = null;

function wakeBackground() {
    bg.classList.add('active');
    clearTimeout(wakeTimer);
    wakeTimer = setTimeout(() => {
        bg.classList.remove('active');
    }, 2000);
}

function updateNavbar() {
    if (window.scrollY > 30) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

const hireBtn = document.getElementById('hire-btn');
if (hireBtn) {
    hireBtn.addEventListener('click', () => {
        window.open('Paras_Shelar_Resume.pdf', '_blank');
    });
}

document.querySelectorAll('#options a').forEach(link => {
    link.addEventListener('click', (e) => {
        if (link.getAttribute('href') === '#home') {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            e.preventDefault();
            const offset = navbar.offsetHeight + 16;
            window.scrollTo({
                top: target.getBoundingClientRect().top + window.scrollY - offset,
                behavior: 'smooth'
            });
        }
    });
});

window.addEventListener('mousemove', wakeBackground);
window.addEventListener('mouseleave', () => {
    bg.classList.remove('active');
});

window.addEventListener('touchmove', wakeBackground);
window.addEventListener('mousedown', wakeBackground);
window.addEventListener('keydown', wakeBackground);
window.addEventListener('wheel', wakeBackground);
window.addEventListener('scroll', () => {
    wakeBackground();
    updateNavbar();
});

updateNavbar();
