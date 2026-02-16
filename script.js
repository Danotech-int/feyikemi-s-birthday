// Array of colors for confetti pieces
const confettiColors = ['#ff6b9d', '#c06c84', '#f67280', '#355c7d', '#feca57'];

// ============================================
// SPARKLE ANIMATION FUNCTIONALITY
// ============================================

// Array to store all active sparkle particles
let sparkleParticles = [];

// Maximum number of sparkles to show at once
const maxSparkles = 30;

// Array of sparkle colors (lighter, more glittery colors)
const sparkleColors = ['#ffffff', '#fff59d', '#81d4fa', '#ce93d8', '#ffccbc', '#f8bbd0'];

// Class to represent a single sparkle particle
class SparkleParticle {
    // Constructor to initialize a new sparkle particle
    constructor() {
        this.x = Math.random() * canvas.width; // Random X position across screen
        this.y = canvas.height + Math.random() * 100; // Start below screen bottom
        this.size = Math.random() * 3 + 1; // Random size between 1 and 4 pixels
        this.speedY = -(Math.random() * 1 + 0.3); // Float upward slowly (negative = up)
        this.speedX = Math.random() * 0.5 - 0.25; // Slight horizontal drift
        this.color = sparkleColors[Math.floor(Math.random() * sparkleColors.length)];
        // Random color from sparkleColors array
        this.opacity = Math.random(); // Random starting opacity
        this.twinkleSpeed = Math.random() * 0.03 + 0.01; // Random twinkle speed
        this.growing = Math.random() > 0.5; // Random direction for opacity change
    }
    
    // Method to update sparkle position and twinkle effect
    update() {
        this.y += this.speedY; // Move upward
        this.x += this.speedX; // Drift horizontally
        
        // Twinkle effect - change opacity
        if (this.growing) {
            this.opacity += this.twinkleSpeed; // Increase opacity
            if (this.opacity >= 1) {
                // If fully bright, start fading
                this.opacity = 1;
                this.growing = false;
            }
        } else {
            this.opacity -= this.twinkleSpeed; // Decrease opacity
            if (this.opacity <= 0) {
                // If fully dim, start brightening
                this.opacity = 0;
                this.growing = true;
            }
        }
    }
    
    // Method to draw the sparkle particle on canvas
    draw() {
        ctx.save(); // Save current canvas state
        
        // Draw the sparkle as a star shape
        ctx.translate(this.x, this.y); // Move to sparkle position
        
        // Set sparkle color with current opacity
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity; // Set transparency
        
        // Draw a small star/cross shape
        ctx.beginPath(); // Start new path
        
        // Horizontal line of the star
        ctx.moveTo(-this.size, 0); // Move to left point
        ctx.lineTo(this.size, 0); // Draw to right point
        
        // Vertical line of the star
        ctx.moveTo(0, -this.size); // Move to top point
        ctx.lineTo(0, this.size); // Draw to bottom point
        
        // Diagonal line 1
        ctx.moveTo(-this.size * 0.7, -this.size * 0.7); // Top-left
        ctx.lineTo(this.size * 0.7, this.size * 0.7); // Bottom-right
        
        // Diagonal line 2
        ctx.moveTo(this.size * 0.7, -this.size * 0.7); // Top-right
        ctx.lineTo(-this.size * 0.7, this.size * 0.7); // Bottom-left
        
        ctx.strokeStyle = this.color; // Set stroke color
        ctx.lineWidth = 1.5; // Set line thickness
        ctx.stroke(); // Draw the star lines
        
        // Draw a small circle in the center for extra sparkle
        ctx.beginPath(); // Start new path
        ctx.arc(0, 0, this.size * 0.5, 0, Math.PI * 2); // Draw circle
        ctx.fill(); // Fill the circle
        
        ctx.restore(); // Restore canvas state
    }
    
    // Check if sparkle has moved off screen (top)
    isOffScreen() {
        return this.y < -10; // Return true if above screen
    }
}

// Function to create new sparkles continuously
function createSparkles() {
    // Only create new sparkles if under the maximum
    if (sparkleParticles.length < maxSparkles) {
        // Add 1-2 new sparkles randomly
        const numToCreate = Math.random() > 0.7 ? 2 : 1;
        for (let i = 0; i < numToCreate; i++) {
            sparkleParticles.push(new SparkleParticle());
        }
    }
}

// Function to update and draw all sparkles
function drawSparkles() {
    // Create new sparkles periodically
    createSparkles();
    
    // Loop through sparkles backwards (safe for removal)
    for (let i = sparkleParticles.length - 1; i >= 0; i--) {
        const sparkle = sparkleParticles[i]; // Get current sparkle
        sparkle.update(); // Update position and opacity
        sparkle.draw(); // Draw on canvas
        
        // Remove sparkles that have floated off screen
        if (sparkle.isOffScreen()) {
            sparkleParticles.splice(i, 1); // Remove from array
        }
    }
}

// ============================================
// CELEBRATE BUTTON FUNCTIONALITY
// ============================================

// Get the celebrate button element from HTML
window.addEventListener("DOMContentLoaded", () => {
  const celebrateBtn = document.getElementById("celebrate-btn");

  if (!celebrateBtn) {
    console.error("Celebrate button not found!");
    return;
  }

  celebrateBtn.addEventListener("click", () => {
    console.log("Button clicked!"); // DEBUG

    createConfetti(canvas.width / 2, canvas.height * 0.5, 120);

    sparkleParticles = [];

    flowerExplosion();

    for (let i = 0; i < 15; i++) {
      setTimeout(createSparkles, i * 100);
    }
  });
});


// ============================================
// FLIP CARD FUNCTIONALITY
// ============================================

// Get all flip card elements from the HTML
const flipCards = document.querySelectorAll('.flip-card');

// Loop through each flip card and add click event listener
flipCards.forEach(function(card) {
    // Add click event listener to each card
    card.addEventListener('click', function() {
        // Toggle the 'flipped' class on the card
        // If card has 'flipped' class, remove it
        // If card doesn't have 'flipped' class, add it
        this.classList.toggle('flipped');
        
        // Optional: Create small confetti burst when card is flipped
        // Only trigger confetti when flipping TO the back (adding 'flipped' class)
        if (this.classList.contains('flipped')) {
            // Get the card's position on the page
            const cardRect = this.getBoundingClientRect();
            // Calculate center X position of the card
            const cardCenterX = cardRect.left + (cardRect.width / 2);
            // Calculate center Y position of the card
            const cardCenterY = cardRect.top + (cardRect.height / 2);
            
            // Create small confetti burst at card center
            createConfetti(
                cardCenterX, // X position at card center
                cardCenterY, // Y position at card center
                20 // Create 20 confetti particles
            );
        }
    });
});

// Animation loop to update and draw confetti
function animateConfetti() {
    // Clear entire canvas for new frame
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw sparkles first (behind confetti)
    drawSparkles();
    
    // Loop through all confetti particles (backwards to safely remove)
    for (let i = confettiParticles.length - 1; i >= 0; i--) {
        // Get current particle
        const particle = confettiParticles[i];
        // Update particle position and rotation
        particle.update();
        // Draw particle on canvas
        particle.draw();
        
        // Check if particle has fallen off bottom of screen
        if (particle.y > canvas.height) {
            // Remove particle from array (it's no longer visible)
            confettiParticles.splice(i, 1);
        }
    }
    
    // Request next animation frame (creates smooth continuous animation)
    requestAnimationFrame(animateConfetti);
}

// -----------------------------
// BIRTHDAY COUNTDOWN
// -----------------------------
const countdownTarget = new Date("2026-02-17T00:01:00+00:00");

function updateCountdown() {
  const now = new Date();
  const diff = countdownTarget - now;

  if (diff <= 0) return;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);

