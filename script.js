document.addEventListener("DOMContentLoaded", () => {
    const noBtn = document.getElementById("noBtn");
    const yesBtn = document.getElementById("yesBtn");
    const popup = document.getElementById("popup");
    const closePopup = document.getElementById("closePopup");
    const hand = document.getElementById("hand");

    const montageOverlay = document.getElementById("montageOverlay");
    const montageImage = document.getElementById("montageImage");
    const closeMontage = document.getElementById("closeMontage");

    const bgMusic = document.getElementById("bgMusic");
    const musicToggle = document.getElementById("musicToggle");

    let activated = false;
    let musicPlaying = false;
    let firstInteraction = false;

    // Autoplay music
    document.body.addEventListener("click", () => {
        if (!firstInteraction) {
            bgMusic.volume = 0.4;
            bgMusic.play();
            musicPlaying = true;
            musicToggle.textContent = "🔊";
            firstInteraction = true;
        }
    });

    // Music toggle
    musicToggle.addEventListener("click", (event) => {
        event.stopPropagation();
        if (musicPlaying) {
            bgMusic.pause();
            musicToggle.textContent = "🔇";
        } else {
            bgMusic.play();
            musicToggle.textContent = "🔊";
        }
        musicPlaying = !musicPlaying;
    });

    // No button runaway
    noBtn.addEventListener("mouseover", () => {
        if (!activated) {
            noBtn.style.position = "absolute";
            activated = true;
        }

        const maxX = window.innerWidth - noBtn.clientWidth;
        const maxY = window.innerHeight - noBtn.clientHeight;

        const x = Math.random() * maxX;
        const y = Math.random() * maxY;
        const rotate = Math.random() * 40 - 20;

        noBtn.style.left = `${x}px`;
        noBtn.style.top = `${y}px`;
        noBtn.style.transform = `rotate(${rotate}deg) scale(1.1)`;

        setTimeout(() => {
            noBtn.style.transform = "rotate(0deg) scale(1)";
        }, 200);
    });

    // No button clicked → hand + confetti
    noBtn.addEventListener("click", () => {
        const rect = noBtn.getBoundingClientRect();

        hand.style.left = rect.left + rect.width / 2 - 20 + "px";
        hand.style.top = rect.top - 60 + "px";
        hand.style.opacity = 1;

        setTimeout(() => hand.style.top = rect.top - 10 + "px", 300);
        setTimeout(() => hand.style.top = rect.top - 20 + "px", 600);
        setTimeout(() => hand.style.top = rect.top - 10 + "px", 800);
        setTimeout(() => hand.style.top = rect.top - 20 + "px", 1000);

        setTimeout(() => {
            createConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
            noBtn.style.opacity = 0;
            noBtn.style.pointerEvents = "none";
        }, 1200);

        setTimeout(() => hand.style.opacity = 0, 1500);
    });

    // YES popup
    yesBtn.addEventListener("click", () => {
        popup.style.display = "flex";
    });

    // Open montage
    closePopup.addEventListener("click", () => {
        popup.style.display = "none";
        startMontage();
    });

    // Close montage
    closeMontage.addEventListener("click", () => {
        montageOverlay.style.display = "none";
    });

    // Confetti generator
    function createConfetti(x, y) {
        const colors = ["#ffb3d9", "#ffd6e8", "#ffe6f2", "#ffcce0", "#ff99cc"];

        for (let i = 0; i < 40; i++) {
            const conf = document.createElement("div");
            conf.classList.add("confetti");

            conf.style.left = x + "px";
            conf.style.top = y + "px";
            conf.style.background = colors[Math.floor(Math.random() * colors.length)];

            conf.style.setProperty("--x", (Math.random() * 300 - 150) + "px");
            conf.style.setProperty("--y", (Math.random() * 300 - 150) + "px");

            document.body.appendChild(conf);
            setTimeout(() => conf.remove(), 1000);
        }
    }

    // Montage slideshow (FIXED)
    const montageImages = [
        "Montage 1.jpg",
        "Montage 2.jpg",
        "Montage 3.jpg",
        "Final Montage.jpg"
    ];

    let montageIndex = 0;

    function startMontage() {
        montageOverlay.style.display = "flex";
        montageIndex = 0;
        showMontageImage();
    }

    function showMontageImage() {
        const imgSrc = montageImages[montageIndex];

        montageImage.style.opacity = 0;

        const tempImg = new Image();
        tempImg.src = imgSrc;

        tempImg.onload = () => {
            montageImage.src = imgSrc;

            setTimeout(() => {
                montageImage.style.opacity = 1;
            }, 50);

            montageIndex++;

            if (montageIndex < montageImages.length) {
                setTimeout(showMontageImage, 3000);
            }
        };
    }
});
