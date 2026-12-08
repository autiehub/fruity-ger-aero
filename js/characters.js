// =====================================
// FRULUXE GUARDIANS CHARACTER DETAILS
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    const modal = document.getElementById("characterModal");
    const modalTitle = document.getElementById("modalTitle");
    const modalDescription = document.getElementById("modalDescription");

    const closeButton = document.querySelector(".modal-close");

    const detailButtons = document.querySelectorAll(
        ".character-details"
    );

    // CHARACTER INFORMATION

    const characters = {

        kycie: {
            name: "Kycie Levi",
            description:
                "Kycie is the Strawberry Guardian. Her strawberry brooch grants her purification and teleportation abilities. Her magical companion is Fresabelle, a strawberry cow. She helps cleanse supernatural corruption and travel between locations."
        },

        savannah: {
            name: "Savannah 'Nana' De Leon",
            description:
                "Savannah is the Banana Guardian. Her banana brooch gives her time and speed manipulation abilities, along with illusions. Her magical companion is Nanner, a banana sloth. She can use her abilities to alter the pace of events and confuse supernatural threats."
        },

        ruby: {
            name: "Ruby da Silva",
            description:
                "Ruby is the Coconut Guardian. Her coconut brooch gives her the ability to manipulate water. Her magical companion is Coco, a coconut dwarf hamster. She can control and shape water to help protect others."
        },

        alani: {
            name: "Alani Kealoha",
            description:
                "Alani is the Orange Guardian. Her orange brooch gives her citrus-based abilities, including zesty shockwaves and solar citrus blasts. Her magical companion is Clementine, a tangerine Pomeranian. Her powers combine citrus energy with bright solar bursts."
        }

    };


    // OPEN MODAL

    function openModal(characterId, triggerButton) {

        const character = characters[characterId];

        if (!character) {
            return;
        }

        modalTitle.textContent = character.name;

        modalDescription.textContent = character.description;

        modal.classList.add("active");

        modal.setAttribute("aria-hidden", "false");
        modal.removeAttribute("inert");

        document.body.style.overflow = "hidden";

        closeButton.focus();

        modal.dataset.triggerId = triggerButton.dataset.character;
    }


    // CLOSE MODAL

    function closeModal() {

        if (!modal.classList.contains("active")) {
            return;
        }

        modal.classList.remove("active");

        modal.setAttribute("aria-hidden", "true");
        modal.setAttribute("inert", "");

        document.body.style.overflow = "";

        const previousButton = document.querySelector(
            `.character-details[data-character="${modal.dataset.triggerId}"]`
        );

        if (previousButton) {
            previousButton.focus();
        }

    }


    // MORE DETAILS BUTTONS

    detailButtons.forEach(button => {

        button.addEventListener("click", () => {

            const characterId = button.dataset.character;

            openModal(characterId, button);

        });

    });


    // CLOSE BUTTON

    closeButton.addEventListener("click", closeModal);


    // CLICK OUTSIDE MODAL

    modal.addEventListener("click", event => {

        if (event.target === modal) {
            closeModal();
        }

    });


    // ESCAPE KEY

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            modal.classList.contains("active")
        ) {
            closeModal();
        }

    });

});