// --- Matrix Effect (Optimized) ---
const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const chars = '01アイウエオカキクケコサシスセソタチツテト';
const fontSize = 14;
const columns = canvas.width / fontSize;
const drops = Array(Math.floor(columns)).fill(1);

function drawMatrix() {
    ctx.fillStyle = 'rgba(10, 14, 39, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#00ff88';
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
    }
}
setInterval(drawMatrix, 40);

// --- Scroll Reveal Animation ---
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 150;

    revealElements.forEach((reveal) => {
        const elementTop = reveal.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            reveal.classList.add('active');
        }
    });
};
window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // Llama una vez al cargar para elementos visibles

// --- Animated Counters (Starts at 0, counts up) ---
const counters = document.querySelectorAll('.stat-number');
let activated = false;

window.addEventListener('scroll', () => {
    const container = document.querySelector('.stats-section');
    if(container) {
        const containerTop = container.getBoundingClientRect().top;
        
        // Activa el contador cuando el contenedor está a la vista
        if (containerTop < window.innerHeight - 200 && !activated) {
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const duration = 2000; 
                const increment = target / (duration / 20);
                
                let current = 0;
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        // Muestra el número redondeado y añade '+' o '%'
                        counter.innerText = Math.ceil(current) + (target === 99 ? '%' : '+');
                        setTimeout(updateCounter, 20);
                    } else {
                        // Asegura que el número final sea el target exacto
                        counter.innerText = target + (target === 99 ? '%' : '+');
                    }
                };
                updateCounter();
            });
            activated = true;
        }
    }
});

// --- Mobile Menu Toggle ---
function toggleMenu() {
    const menu = document.getElementById('nav-menu');
    menu.classList.toggle('show');
}