
/* =========================================
   CONFIGURACIÓN DE FOTOGRAFÍAS
========================================= */

// Aquí podrás cambiar las fotografías,
// sus títulos y sus recuerdos.

const memories = [
    {
        image: "assets/images/foto-1.jpg",
        title: "Un recuerdo especial",
        description: "Un momento que siempre voy a guardar con mucho cariño en mi corazón."
    },
    {
        image: "assets/images/foto-2.jpg",
        title: "Nuestra felicidad",
        description: "Porque los momentos más sencillos contigo terminan siendo los más especiales."
    },
    {
        image: "assets/images/foto-3.jpg",
        title: "Siempre juntos",
        description: "Gracias por estar presente y por regalarme tantos recuerdos bonitos."
    },
    {
        image: "assets/images/foto-4.jpg",
        title: "Mi persona favorita",
        description: "No importa cuánto tiempo pase, estos recuerdos siempre serán importantes para mí."
    }
];



/* =========================================
   GALERÍA INTERACTIVA
========================================= */

const galleryGrid = document.getElementById("galleryGrid");

const photoViewer = document.getElementById("photoViewer");
const viewerImage = document.getElementById("viewerImage");
const viewerTitle = document.getElementById("viewerTitle");
const viewerText = document.getElementById("viewerText");
const photoCounter = document.getElementById("photoCounter");

const closeViewer = document.getElementById("closeViewer");
const previousPhoto = document.getElementById("previousPhoto");
const nextPhoto = document.getElementById("nextPhoto");

let currentPhoto = 0;

function createGallery() {
    memories.forEach((memory, index) => {
        const card = document.createElement("article");
        card.classList.add("memory-card", "reveal");

        const image = document.createElement("img");
        image.src = memory.image;
        image.alt = memory.title;
        image.loading = "lazy";

        image.addEventListener("error", () => {
            image.style.display = "none";
            card.classList.add("photo-missing");
        });

        const title = document.createElement("h3");
        title.textContent = memory.title;

        const description = document.createElement("p");
        description.textContent = memory.description;

        const hint = document.createElement("span");
        hint.classList.add("photo-hint");
        hint.textContent = "Ver recuerdo ↗";

        card.append(image, title, description, hint);

        card.addEventListener("click", () => {
            openPhoto(index);
        });

        galleryGrid.appendChild(card);
    });
}

function openPhoto(index) {
    currentPhoto = index;

    const memory = memories[currentPhoto];

    viewerImage.src = memory.image;
    viewerImage.alt = memory.title;
    viewerTitle.textContent = memory.title;
    viewerText.textContent = memory.description;

    photoCounter.textContent =
        `${currentPhoto + 1} / ${memories.length}`;

    photoViewer.classList.add("active");
    photoViewer.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
}

function closePhoto() {
    photoViewer.classList.remove("active");
    photoViewer.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";
}

function changePhoto(direction) {
    currentPhoto += direction;

    if (currentPhoto < 0) {
        currentPhoto = memories.length - 1;
    }

    if (currentPhoto >= memories.length) {
        currentPhoto = 0;
    }

    openPhoto(currentPhoto);
}

closeViewer.addEventListener("click", closePhoto);

previousPhoto.addEventListener("click", () => {
    changePhoto(-1);
});

nextPhoto.addEventListener("click", () => {
    changePhoto(1);
});

photoViewer.addEventListener("click", (event) => {
    if (event.target === photoViewer) {
        closePhoto();
    }
});

document.addEventListener("keydown", (event) => {
    if (!photoViewer.classList.contains("active")) {
        return;
    }

    if (event.key === "Escape") {
        closePhoto();
    }

    if (event.key === "ArrowRight") {
        changePhoto(1);
    }

    if (event.key === "ArrowLeft") {
        changePhoto(-1);
    }
});

createGallery();



/* =========================================
   BOTÓN COMENZAR
========================================= */

const startButton = document.getElementById("startButton");
const historySection = document.getElementById("historia");

startButton.addEventListener("click", () => {
    historySection.scrollIntoView({
        behavior: "smooth"
    });

    // El navegador permite iniciar la música
    // después de una interacción del usuario.
    playMusic();
});


/* =========================================
   MÚSICA DE FONDO
========================================= */

const backgroundMusic = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const musicIcon = document.getElementById("musicIcon");
const musicText = document.getElementById("musicText");

let isMusicPlaying = false;

async function playMusic() {
    try {
        backgroundMusic.currentTime = 0;
        await backgroundMusic.play();

        isMusicPlaying = true;
        updateMusicButton();

    } catch (error) {
        console.log("No se pudo reproducir la música:", error);
        isMusicPlaying = false;
        updateMusicButton();
    }
}

function pauseMusic() {
    backgroundMusic.pause();

    isMusicPlaying = false;
    updateMusicButton();
}

function updateMusicButton() {
    if (isMusicPlaying) {
        musicIcon.textContent = "♫";
        musicText.textContent = "Pausar";
        musicButton.setAttribute("aria-label", "Pausar música");
    } else {
        musicIcon.textContent = "♪";
        musicText.textContent = "Música";
        musicButton.setAttribute("aria-label", "Reproducir música");
    }
}

musicButton.addEventListener("click", () => {
    if (isMusicPlaying) {
        pauseMusic();
    } else {
        playMusic();
    }
});


/* =========================================
   REVELAR CARTA FINAL
========================================= */

const envelope = document.getElementById("envelope");
const openLetterButton = document.getElementById("openLetterButton");
const letterHint = document.getElementById("letterHint");
const letterBackdrop = document.getElementById("letterBackdrop");

openLetterButton.addEventListener("click", () => {
    const isOpen = envelope.classList.toggle("open");

    if (isOpen) {
        letterBackdrop.classList.add("active");

        openLetterButton.innerHTML =
            'Cerrar mi carta <span>♥</span>';

        letterHint.textContent =
            "Estas palabras son solo para ti, mamá. ♥";

        document.body.style.overflow = "hidden";

        // Lleva suavemente la vista hacia la carta.
        setTimeout(() => {
            envelope.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }, 150);

    } else {
        letterBackdrop.classList.remove("active");

        openLetterButton.innerHTML =
            'Abrir mi carta <span>♥</span>';

        letterHint.textContent =
            "Hay palabras que salen directamente del corazón.";

        document.body.style.overflow = "";
    }
});

letterBackdrop.addEventListener("click", () => {
    envelope.classList.remove("open");
    letterBackdrop.classList.remove("active");

    openLetterButton.innerHTML =
        'Abrir mi carta <span>♥</span>';

    letterHint.textContent =
        "Hay palabras que salen directamente del corazón.";

    document.body.style.overflow = "";
});



/* =========================================
   ANIMACIONES AL DESPLAZARSE
========================================= */

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

function observeElements() {
    const elements = document.querySelectorAll(".reveal:not(.visible)");

    elements.forEach((element) => {
        observer.observe(element);
    });
}

// Observamos las secciones y las tarjetas
// de fotografías, incluso después de crearlas.
observeElements();

const galleryObserver = new MutationObserver(() => {
    observeElements();
});

galleryObserver.observe(galleryGrid, {
    childList: true
});
