const startButton = document.getElementById("startButton");
const welcome = document.getElementById("welcome");
const surprise = document.getElementById("surprise");

// ===== COLORES DEL CONFETI =====

const colors = [
    "#b66886",
    "#FFB6D0",
    "#d954de",
    "#F8C8DC",
    "#d48ce0",
    "#FF8FB8",
    "#FADADD",
    "#FFC0CB"
];

// ===== CONFETI =====

function createConfetti() {

    for (let i = 0; i < 100; i++) {

        const piece = document.createElement("div");

        piece.style.position = "fixed";
        piece.style.top = "-15px";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.width = "9px";
        piece.style.height = "12px";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.zIndex = "1000";
        piece.style.pointerEvents = "none";
        piece.style.borderRadius = "3px";

        piece.animate(
            [
                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform: `translateY(110vh) rotate(${Math.random() * 720}deg)`,
                    opacity: 0
                }
            ],
            {
                duration: 3000 + Math.random() * 2000,
                easing: "linear"
            }
        );

        document.body.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 5100);
    }
}

// ===== BOTON DE BIENVENIDA =====

startButton.addEventListener("click", function() {

    welcome.classList.add("hidden");
    surprise.classList.remove("hidden");

    createConfetti();
    setInterval(createSparkle, 400);
});

// ===== PASTEL INTERACTIVO =====

const candleButton = document.getElementById("candleButton");
const candleMessage = document.getElementById("candleMessage");
const birthdayConfetti = document.getElementById("birthdayConfetti");

if (candleButton) {

    candleButton.addEventListener("click", function() {

        document.querySelectorAll(".flame").forEach(flame => {
            flame.remove();
        });

        candleButton.classList.add("hidden");
        candleMessage.classList.remove("hidden");

        birthdayConfetti.classList.add("active");

        setTimeout(() => {
            birthdayConfetti.classList.remove("active");
        }, 8000);

    });
}

// ===== CARTA PARA JULI =====

const letterButton = document.getElementById("letterButton");
const letterEnvelope = document.getElementById("letterEnvelope");
const letter = document.getElementById("letter");

if (letterButton && letterEnvelope && letter) {

    letterButton.addEventListener("click", function() {

        // Abrir el sobre
        letterEnvelope.classList.add("open");

        // Ocultar el botón
        letterButton.classList.add("hidden");

        // Mostrar la carta
        setTimeout(() => {

           letter.classList.remove("letter-hidden");
letter.classList.add("show-letter");

            createConfetti();

        }, 1200);

    });
}

// ===== PETALOS FLOTANTES =====

function createPetal() {

    const petal = document.createElement("div");
    petal.classList.add("petal");

    petal.style.left = Math.random() * 100 + "vw";
    petal.style.animationDuration = (4 + Math.random() * 4) + "s";
    petal.style.width = (10 + Math.random() * 12) + "px";
    petal.style.height = (15 + Math.random() * 15) + "px";

    document.body.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 8000);
}

setInterval(createPetal, 300);

console.log("🌸 Los pétalos están funcionando");

// ===== DESTELLOS MAGICOS =====

function createSparkle() {

    const sparkle = document.createElement("div");

    sparkle.textContent = Math.random() > 0.5 ? "✦" : "✧";

    sparkle.style.position = "fixed";
    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.top = Math.random() * 100 + "vh";
    sparkle.style.color = Math.random() > 0.5 ? "#FFFFFF" : "#FFC0CB";
    sparkle.style.fontSize = (8 + Math.random() * 12) + "px";
    sparkle.style.textShadow = "0 0 10px #FFB6D0";
    sparkle.style.pointerEvents = "none";
    sparkle.style.zIndex = "1001";

    document.body.appendChild(sparkle);

    const animation = sparkle.animate(
        [
            { opacity: 0, transform: "scale(0) rotate(0deg)" },
            { opacity: 1, transform: "scale(1.2) rotate(90deg)" },
            { opacity: 0, transform: "scale(0) rotate(180deg)" }
        ],
        {
            duration: 1500 + Math.random() * 1500,
            easing: "ease-in-out"
        }
    );

    animation.onfinish = () => sparkle.remove();
}