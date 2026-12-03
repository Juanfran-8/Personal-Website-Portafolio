
const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");
const hero = document.querySelector(".hero");

let particles = [];

const mouse = {
    x: null,
    y: null,
    radius: 140
};

const connectionDistance = 145;
const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

class Particle {
    constructor() {
        // More particles on the left side
        const leftSide = Math.random() < 0.7;

        this.x = Math.random() *
            canvas.width * (leftSide ? 0.55 : 1);

        this.y = Math.random() * canvas.height;

        this.radius = Math.random() * 1.5 + 0.5;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) {
            this.vx *= -1;
        }

        if (this.y < 0 || this.y > canvas.height) {
            this.vy *= -1;
        }

        if (mouse.x !== null) {
            const dx = this.x - mouse.x;
            const dy = this.y - mouse.y;
            const distance = Math.hypot(dx, dy);

            if (distance > 0 && distance < mouse.radius) {
                const force =
                    (mouse.radius - distance) / mouse.radius;

                this.x += (dx / distance) * force * 2;
                this.y += (dy / distance) * force * 2;
            }
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(
            this.x, this.y,
            this.radius, 0, Math.PI * 2
        );
        ctx.fillStyle = "#397eaf";
        ctx.fill();
    }
}

function createParticles() {
    particles = [];

    const area = canvas.width * canvas.height;
    const count = Math.min(
        140,
        Math.max(25, Math.floor(area / 7000))
    );

    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }
}

function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.hypot(dx, dy);

            if (distance < connectionDistance) {
                const opacity =
                    1 - distance / connectionDistance;

                ctx.beginPath();
                ctx.strokeStyle =
                    `rgba(55, 126, 175, ${opacity * 0.5})`;

                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
}

function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const particle of particles) {
        if (!reducedMotion) particle.update();
        particle.draw();
    }

    drawConnections();

    if (!reducedMotion) {
        requestAnimationFrame(render);
    }
}

function resizeCanvas() {
    canvas.width = hero.clientWidth;
    canvas.height = hero.clientHeight;
    createParticles();

    if (reducedMotion) render();
}

hero.addEventListener("mousemove", (event) => {
    const rect = canvas.getBoundingClientRect();

    mouse.x = event.clientX - rect.left;
    mouse.y = event.clientY - rect.top;
});

hero.addEventListener("mouseleave", () => {
    mouse.x = null;
    mouse.y = null;
});

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
render();
