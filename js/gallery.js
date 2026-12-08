// =====================================
// GALLERY LIGHTBOX
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    const galleryItems =
        document.querySelectorAll(".gallery-item");

    const lightbox =
        document.getElementById("lightbox");

    const lightboxImage =
        document.getElementById("lightboxImage");

    const closeButton =
        document.querySelector(".lightbox-close");

    if (!lightbox || !lightboxImage) return;

    // OPEN GALLERY IMAGE
    galleryItems.forEach(item => {
        item.addEventListener("click", () => {
            const imagePath = item.dataset.image;

            if (!imagePath) return;

            lightboxImage.src = imagePath;

            const thumbnail = item.querySelector("img");
            lightboxImage.alt = thumbnail
                ? thumbnail.alt
                : "Expanded gallery artwork";

            lightbox.classList.add("open");
            lightbox.setAttribute("aria-hidden", "false");
        });
    });

    // CLOSE BUTTON
    function closeLightbox() {
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
        lightboxImage.src = "";
    }

    if (closeButton) {
        closeButton.addEventListener("click", closeLightbox);
    }

    // CLICK OUTSIDE IMAGE TO CLOSE
    lightbox.addEventListener("click", event => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    // ESCAPE KEY TO CLOSE
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeLightbox();
        }
    });

});