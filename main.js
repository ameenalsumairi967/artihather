// =======================

const hambBtn = document.getElementById('hambBtn');
const navLinks = document.getElementById('navLinks');
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;
const backTop = document.getElementById('backTop');

// =======================
// 1. القائمة المتجاوبة (الهامبرغر)
// =======================
hambBtn.addEventListener('click', () => {
    navLinks.classList.toggle('show');
    hambBtn.setAttribute('aria-expanded', navLinks.classList.contains('show'));
});

// إغلاق القائمة عند الضغط على رابط
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
            navLinks.classList.remove('show');
            hambBtn.setAttribute('aria-expanded', 'false');
        }
    });
});

// =======================

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') root.setAttribute('data-theme', 'light');

themeToggle.addEventListener('click', () => {
    const isLight = root.getAttribute('data-theme') === 'light';
    root.setAttribute('data-theme', isLight ? '' : 'light');
    localStorage.setItem('theme', isLight ? 'dark' : 'light');
    showToast(isLight ? "The Dark Mode" : "The Light Mode");
});


window.addEventListener('scroll', () => {
    backTop.style.display = window.scrollY > 300 ? 'block' : 'none';
});
backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// =======================

window.addEventListener('DOMContentLoaded', () => {
    const hour = new Date().getHours();
    let greet = "Hello friend";
    if (hour < 12) greet = "Good Morning";
    else if (hour < 18) greet = "Good Night";
    else greet = "Happy night";

    showToast(greet + " في ArTiHather Academy");
});

// =======================
// 5. تأثير عند تمرير الصفحة (Reveal on Scroll)
// =======================
const revealElements = document.querySelectorAll('.card, .content h2');
const revealOnScroll = () => {
    const trigger = window.innerHeight * 0.85;
    revealElements.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < trigger) el.classList.add('visible');
    });
};
window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

// =======================
// 6. نظام إشعارات (Toast)
// =======================
function showToast(message) {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.position = 'fixed';
    toast.style.bottom = '20px';
    toast.style.right = '20px';
    toast.style.background = 'rgba(0,0,0,0.8)';
    toast.style.color = '#fff';
    toast.style.padding = '10px 16px';
    toast.style.borderRadius = '8px';
    toast.style.zIndex = '9999';
    toast.style.fontSize = '0.95rem';
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.4s ease';
    document.body.appendChild(toast);

    requestAnimationFrame(() => { toast.style.opacity = '1'; });
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}