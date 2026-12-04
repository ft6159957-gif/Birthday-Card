
function openGift() {

    document.getElementById("gift").style.display = "none";

    document.getElementById("surprise").classList.add("show");

    createHearts();
}

function createHearts() {

    const emojis = ["💗", "💕", "💖", "🌸", "✨"];

    for (let i = 0; i < 30; i++) {

        const heart = document.createElement("div");

        heart.innerText =
            emojis[Math.floor(Math.random() * emojis.length)];

        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = "-30px";
        heart.style.fontSize = "25px";
        heart.style.zIndex = "10";
        heart.style.pointerEvents = "none";

        document.body.appendChild(heart);

        const duration = 3000 + Math.random() * 2000;

        heart.animate(
            [
                { transform: "translateY(0)", opacity: 1 },
                { transform: "translateY(110vh)", opacity: 0 }
            ],
            {
                duration: duration,
                easing: "linear"
            }
        );

        setTimeout(function() {
            heart.remove();
        }, duration);
    }
}
