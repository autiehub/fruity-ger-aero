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
    document.addEventListener("DOMContentLoaded", () => {
        
        const restartButton =
            document.getElementById("restartGameButton");
            
        const gameFrame =
            document.getElementById("renpyGame");

    const gameURL =
        "https://autiehub.github.io/fruity-ger-aero-renpy/FruityGerAero-1.0-web/index.html";

    if (restartButton && gameFrame) {
        
        restartButton.addEventListener("click", () => {
            
            console.log("Restart button clicked!");
            
            restartButton.textContent = "↻ Restarting...";
            
            gameFrame.src = gameURL + "?restart=" + Date.now();
            
            gameFrame.onload = () => {
                restartButton.textContent = "↻ Restart Game";
            };
        
        });

    } else {
        console.error(
            "Restart button or Ren'Py iframe could not be found."
        );
    }

});
