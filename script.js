const startBtn = document.getElementById("startBtn");
const card = document.getElementById("card");

const title = document.getElementById("title");
const message = document.getElementById("message");

let step = 1;

startBtn.addEventListener("click", function () {

    if (step === 4) {
        showFinalReveal();
        return;
    }

    card.classList.add("changing");

    setTimeout(function () {

        if (step === 1) {

            title.innerHTML =
                "I said<br>don't click it. 😭";

            message.innerHTML =
                "But you did anyway...<br>" +
                "you really don't listen, huh? 😂";

            startBtn.textContent =
                "OKAY... DON'T CLICK THIS ONE";

            step = 2;

        } else if (step === 2) {

            title.innerHTML =
                "Okay...<br>you asked for it.";

            message.innerHTML =
                "This is your last chance. 👀";

            startBtn.textContent =
                "ONE LAST BUTTON";

            step = 3;

        } else if (step === 3) {

            title.innerHTML =
                "Fine... 😌";

            message.innerHTML =
                "But this time,<br>you have to press it.";

            startBtn.textContent =
                "PRESS IT ❤️";

            step = 4;
        }

        card.classList.remove("changing");

    }, 600);
});


function showFinalReveal() {

    document.body.classList.add("final-mode");

    card.classList.add("changing");

    setTimeout(function () {

        card.innerHTML = `

            <div class="final-heart">
                ❤️
            </div>

            <div class="final-small">
                ONE LAST THING...
            </div>

            <h1 class="final-title">
                I LOVE YOU.
            </h1>

            <p class="final-message">
                You already knew...<br>
                but I wanted you to see it here.
            </p>

        `;

        card.classList.remove("changing");

        card.classList.add("final-visible");

        createFinalParticles();

    }, 1000);
}
function createFinalParticles() {

    for (let i = 0; i < 35; i++) {

        const particle = document.createElement("div");

        particle.className = "final-particle";

        particle.style.left =
            Math.random() * 100 + "vw";

        particle.style.top =
            (50 + Math.random() * 45) + "vh";

        particle.style.setProperty(
            "--duration",
            (3 + Math.random() * 5) + "s"
        );

        particle.style.animationDelay =
            Math.random() * 4 + "s";

        document.body.appendChild(particle);
    }
}