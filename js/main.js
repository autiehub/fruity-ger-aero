// =====================================
// FRUITY-GER AERO
// Main JavaScript
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    // MOBILE NAVIGATION
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    const menuSound = document.getElementById("menuSound");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

            menuToggle.textContent = isOpen ? "×" : "☰";

            playSound(menuSound);
        });
    }

    // BACKGROUND MUSIC
    const backgroundMusic =
        document.getElementById("backgroundMusic");

    const musicToggle =
        document.getElementById("musicToggle");

    let musicPlaying = false;

    if (backgroundMusic && musicToggle) {
        backgroundMusic.volume = 0.2;

        musicToggle.addEventListener("click", async () => {
            if (!musicPlaying) {
                try {
                    await backgroundMusic.play();

                    musicPlaying = true;
                    musicToggle.textContent = "♫ Music: ON";
                    musicToggle.setAttribute("aria-pressed", "true");

                } catch (error) {
                    console.warn("Music could not play:", error);
                    musicToggle.textContent = "♫ Music unavailable";
                }

            } else {
                backgroundMusic.pause();

                musicPlaying = false;
                musicToggle.textContent = "♫ Music: OFF";
                musicToggle.setAttribute("aria-pressed", "false");
            }
        });
    }

    // CLICK SOUND
    const clickSound = document.getElementById("clickSound");

    // Only play the general click sound for selected controls.
    // The menu button has its own separate sound.
    document.querySelectorAll(
        ".nav-links a, .button, .character-details, .gallery-item"
    ).forEach(element => {
        element.addEventListener("click", () => {
            playSound(clickSound);
        });
    });
    
    // COPYRIGHT YEAR
    document.querySelectorAll(".copyright-year").forEach(element => {
        element.textContent = new Date().getFullYear();
    });

    // AUDIO HELPER
    function playSound(audio) {
        if (!audio) return;

        audio.currentTime = 0;

        audio.play().catch(() => {
            // Sound may be unavailable or blocked by the browser.
        });
    }

});

// RESTART REN'PY GAME
const restartButton = document.getElementById("restartGameButton");
const gameFrame = document.getElementById("renpyGame");

if (restartButton && gameFrame) {
    
    restartButton.addEventListener("click", () => {
        
        console.log("Restarting Fruity-ger Aero...");
        
        restartButton.disabled = true;
        restartButton.textContent = "↻ Restarting...";

        // Reload the embedded game
        gameFrame.contentWindow.location.reload();

        // Restore button after a short delay
        setTimeout(() => {
            restartButton.disabled = false;
            restartButton.textContent = "↻ Restart Game";
        }, 2000);

    });

}
