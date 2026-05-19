/**
 * INTERACTIVE PROPOSAL WEBSITE LOGIC
 * Adheres to Pinterest Design System guidelines in DESIGN.md
 */



// 1. JSON Array containing Step configurations (6 levels/steps)
const PROPOSAL_STEPS = [
    {
        question: "Will you marry me? 🥺",
        yesButtonMessage: "Yes! 💖",
        noButtonMessage: "No 😢",
        gifLink: "https://media1.tenor.com/m/uhDuP5o7cqcAAAAC/marry-me-cat.gif" // Cute cat proposal/waiting
    },
    {
        question: "Are you absolutely sure? 💔",
        yesButtonMessage: "Yes, I am! 💕",
        noButtonMessage: "No way 🥺",
        gifLink: "https://media1.tenor.com/m/7iDG9aINFZ4AAAAC/sad-sad-eyes.gif" // Cute pleading crying cat
    },
    {
        question: "Please think about it again... 😭",
        yesButtonMessage: "Okay, Yes! 🥰",
        noButtonMessage: "Still No 🛑",
        gifLink: "https://media1.tenor.com/m/dgkEZcp7WDcAAAAd/sad-cry.gif" // Extremely sad crying cat
    },
    {
        question: "But we are perfect together! 🌟",
        yesButtonMessage: "I agree, Yes! 💖",
        noButtonMessage: "Not really 🤐",
        gifLink: "https://media1.tenor.com/m/C0sDllCox8wAAAAd/wah-wah-cat.gif" // Heartbroken cat under blanket
    },
    {
        question: "I'll be super super sad... 🥺👉👈",
        yesButtonMessage: "Fine, Yes! 😍",
        noButtonMessage: "No thanks 🙅‍♀️",
        gifLink: "https://media1.tenor.com/m/Kjgn121Cs5UAAAAd/puppy-dog-eyes-sad.gif" // Puss in boots pleading eyes
    },
    {
        question: "Last chance! You won't say no, right? 🥺",
        yesButtonMessage: "YES! Absolutely! 💍",
        noButtonMessage: "Still No... 😈",
        gifLink: "https://media1.tenor.com/m/Lg21skpXtU4AAAAC/cat-meme.gif" // Classic dramatic screaming/crying cat
    }
];

// Success state hugging cats GIF
const GIF_SUCCESS = "https://media1.tenor.com/m/Au63cvakXBQAAAAC/kiss-cat.gif"; // Adorable happy kissing cats (Success)

// 2. Interactive DOM Elements
const mainGif = document.getElementById("mainGif");
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const mainHeading = document.getElementById("mainHeading");
const buttonContainer = document.getElementById("buttonContainer");
const successContainer = document.getElementById("successContainer");
const proposalCard = document.getElementById("proposalCard");
const navCta = document.getElementById("navCta");
const heartsBg = document.getElementById("floatingHeartsBg");

// Initialize state
let currentStep = 0;
let noClicks = 0;

// Update UI based on current step
function updateStepUI() {
    const step = PROPOSAL_STEPS[currentStep];

    // Smooth crossfade animation for GIF
    mainGif.style.opacity = "0";
    setTimeout(() => {
        mainGif.src = step.gifLink;
        mainGif.style.opacity = "1";
    }, 200);

    // Update texts
    mainHeading.innerText = step.question;
    yesBtn.innerText = step.yesButtonMessage;
    noBtn.innerText = step.noButtonMessage;
}

// Render first step immediately
updateStepUI();

// 3. "No" Button Interaction Logic (6-step cycle)
noBtn.addEventListener("click", () => {
    noClicks++;

    if (noClicks <= 6) {
        // On the 6th click, reset button sizes to normal but keep the last step active
        if (noClicks === 6) {
            currentStep = PROPOSAL_STEPS.length - 1; // Stay on the last step

            const currentScale = Math.max(0.65, 1 - (noClicks * 0.08));
            noBtn.style.transform = `scale(${currentScale})`;

            const yesScale = 1 + (noClicks * 0.12);
            yesBtn.style.transform = `scale(${yesScale})`;

            setTimeout(() => {
                noBtn.style.transform = "scale(1)";
                yesBtn.style.transform = "scale(1)";
                updateStepUI();
            }, 600); // Cute pop timing
        } else {
            // Increment step normally (0 -> 1 -> 2 -> 3 -> 4 -> 5)
            currentStep = noClicks % PROPOSAL_STEPS.length;

            const currentScale = Math.max(0.65, 1 - (noClicks * 0.08));
            noBtn.style.transform = `scale(${currentScale})`;

            const yesScale = 1 + (noClicks * 0.12);
            yesBtn.style.transform = `scale(${yesScale})`;

            updateStepUI();
        }
    } else {
        // If they manage to click while it's jumping, trigger another jump
        jumpNoButton();
    }
});

// Trigger jump on hover ONLY once clicked 6 or more times (sizes returned to normal)
noBtn.addEventListener("mouseenter", () => {
    if (noClicks >= 6) {
        jumpNoButton();
    }
});

// Function to move the "No" button to a random location in the visible viewport
function jumpNoButton() {
    // Check if it's the very first jump to fixed position
    if (noBtn.style.position !== "fixed") {
        // Measure where the button is right now relative to the viewport
        const rect = noBtn.getBoundingClientRect();
        
        // Position it exactly there as fixed, without transition yet
        noBtn.style.position = "fixed";
        noBtn.style.left = `${rect.left}px`;
        noBtn.style.top = `${rect.top}px`;
        noBtn.style.margin = "0";
        
        // Move it to body to escape any container CSS transforms
        document.body.appendChild(noBtn);
        
        // Trigger the jump on the next frame so the transition runs smoothly
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                noBtn.classList.add("jumpy");
                performJump();
            });
        });
    } else {
        performJump();
    }
}

// Sub-function to perform the safe random jump inside the viewport
function performJump() {
    const buttonWidth = noBtn.offsetWidth || 120;
    const buttonHeight = noBtn.offsetHeight || 48;
    const padding = 24; // Stay away from viewport edges
    const topOffset = 64 + padding; // Stay below top nav bar

    const maxX = window.innerWidth - buttonWidth - padding;
    const maxY = window.innerHeight - buttonHeight - padding;

    const minX = padding;
    const minY = topOffset;

    let randomX = minX;
    if (maxX > minX) {
        randomX = Math.floor(minX + Math.random() * (maxX - minX));
    }

    let randomY = minY;
    if (maxY > minY) {
        randomY = Math.floor(minY + Math.random() * (maxY - minY));
    }

    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
}

// Window resize listener to keep the "No" button inside the screen if viewport changes
window.addEventListener("resize", () => {
    if (noBtn.style.position === "fixed") {
        const buttonWidth = noBtn.offsetWidth || 120;
        const buttonHeight = noBtn.offsetHeight || 48;
        const padding = 24;
        const topOffset = 64 + padding;

        const maxX = window.innerWidth - buttonWidth - padding;
        const maxY = window.innerHeight - buttonHeight - padding;

        let currentLeft = parseInt(noBtn.style.left) || padding;
        let currentTop = parseInt(noBtn.style.top) || topOffset;

        // Clamp to safe screen boundaries
        if (currentLeft < padding) currentLeft = padding;
        if (maxX > padding && currentLeft > maxX) currentLeft = maxX;
        
        if (currentTop < topOffset) currentTop = topOffset;
        if (maxY > topOffset && currentTop > maxY) currentTop = maxY;

        noBtn.style.left = `${currentLeft}px`;
        noBtn.style.top = `${currentTop}px`;
    }
});

// 4. "Yes" Button Success Logic
yesBtn.addEventListener("click", () => {
    // Change to success GIF
    mainGif.style.opacity = "0";
    setTimeout(() => {
        mainGif.src = GIF_SUCCESS;
        mainGif.style.opacity = "1";
    }, 200);

    // Hide the proposal card controls
    mainHeading.classList.add("hidden");
    buttonContainer.classList.add("hidden");
    noBtn.classList.add("hidden"); // Remove from view entirely

    // Show custom success screen
    successContainer.classList.remove("hidden");

    // Change primary navigation CTA
    navCta.innerText = "Happily Ever After! 💖";
    navCta.style.backgroundColor = "#103c25"; // Green success branding

    // Start professional canvas celebration confetti
    startConfetti();
});

// 5. Ambient Floating Hearts System
const heartSymbols = ["💖", "💗", "💓", "💕", "🌸", "❤️"];

function createFloatingHeart() {
    if (!heartsBg) return;

    const heart = document.createElement("div");
    heart.classList.add("bg-heart");

    heart.innerText = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    heart.style.left = `${Math.random() * 100}vw`;

    const size = Math.random() * 20 + 12; // 12px to 32px
    heart.style.fontSize = `${size}px`;

    const duration = Math.random() * 6 + 6; // 6s to 12s
    heart.style.animationDuration = `${duration}s`;

    heartsBg.appendChild(heart);

    // Remove to prevent DOM leakage
    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

// Spawn initial hearts scattered across viewport
for (let i = 0; i < 15; i++) {
    setTimeout(() => {
        createFloatingHeart();
        const lastHeart = heartsBg.lastElementChild;
        if (lastHeart) {
            lastHeart.style.bottom = `${Math.random() * 100}vh`;
        }
    }, i * 200);
}

// Keep spawning hearts at a steady rate
setInterval(createFloatingHeart, 450);

// 6. High-Performance Canvas Confetti System
const canvas = document.getElementById("confettiCanvas");
const ctx = canvas.getContext("2d");

let confettiActive = false;
let confettiParticles = [];
const confettiColors = ["#e60023", "#ff6b8b", "#ff4757", "#ffb8b8", "#7e238b", "#617bff", "#c7f0da"];
const heartShape = "heart";
const circleShape = "circle";
const squareShape = "square";

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

class ConfettiParticle {
    constructor() {
        this.x = window.innerWidth / 2;
        this.y = window.innerHeight + 50;

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 12 + 6;

        this.vx = Math.cos(angle) * speed;
        this.vy = -Math.random() * 15 - 5;

        this.size = Math.random() * 8 + 6;
        this.color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 10 - 5;
        this.opacity = 1;
        this.gravity = 0.25;

        const rand = Math.random();
        if (rand < 0.35) {
            this.shape = heartShape;
        } else if (rand < 0.7) {
            this.shape = circleShape;
        } else {
            this.shape = squareShape;
        }
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += this.gravity;
        this.rotation += this.rotationSpeed;

        if (this.vy > 0) {
            this.opacity -= 0.008;
        }
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.fillStyle = this.color;

        if (this.shape === circleShape) {
            ctx.beginPath();
            ctx.arc(0, 0, this.size, 0, Math.PI * 2);
            ctx.fill();
        } else if (this.shape === squareShape) {
            ctx.fillRect(-this.size, -this.size, this.size * 2, this.size * 2);
        } else if (this.shape === heartShape) {
            ctx.beginPath();
            const s = this.size;
            ctx.moveTo(0, s / 4);
            ctx.bezierCurveTo(0, -s / 2, -s, -s / 2, -s, s / 4);
            ctx.bezierCurveTo(-s, s, 0, s * 1.5, 0, s * 1.8);
            ctx.bezierCurveTo(0, s * 1.5, s, s, s, s / 4);
            ctx.bezierCurveTo(s, -s / 2, 0, -s / 2, 0, s / 4);
            ctx.closePath();
            ctx.fill();
        }

        ctx.restore();
    }
}

function startConfetti() {
    if (confettiActive) return;
    confettiActive = true;
    confettiParticles = [];

    for (let i = 0; i < 180; i++) {
        confettiParticles.push(new ConfettiParticle());
    }

    const interval = setInterval(() => {
        if (!confettiActive) {
            clearInterval(interval);
            return;
        }
        for (let i = 0; i < 4; i++) {
            const p = new ConfettiParticle();
            p.x = Math.random() * window.innerWidth;
            p.y = -20;
            p.vy = Math.random() * 4 + 2;
            p.vx = Math.random() * 4 - 2;
            confettiParticles.push(p);
        }
    }, 100);

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = confettiParticles.length - 1; i >= 0; i--) {
            const p = confettiParticles[i];
            p.update();
            p.draw();

            if (p.opacity <= 0 || p.y > window.innerHeight + 50 || p.x < -50 || p.x > window.innerWidth + 50) {
                confettiParticles.splice(i, 1);
            }
        }

        if (confettiActive || confettiParticles.length > 0) {
            requestAnimationFrame(animate);
        }
    }

    animate();
}
