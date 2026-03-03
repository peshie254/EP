// Navigate to message page
const openBtn = document.getElementById("openMessage");

if (openBtn) {
    openBtn.addEventListener("click", () => {
        window.location.href = "message.html";
    });
}


// 🎵 Music Control
const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

if (musicBtn) {
    musicBtn.addEventListener("click", () => {
        if (bgMusic.paused) {
            bgMusic.play();
            musicBtn.textContent = "Pause Music 🎵";
        } else {
            bgMusic.pause();
            musicBtn.textContent = "Play Music 🎵";
        }
    });
}


// ❤️ Floating Hearts Generator
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 10 + "px";

    document.querySelector(".hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 300);


// ✨ Typing Effect for Message
const messageText = `
I know we've had misunderstandings...
But I want you to know something.

You matter to me.
You always have.
And no argument can erase the love I carry for you.

I’d love for us to find our way back.
`;

let index = 0;
const typingElement = document.getElementById("typingText");

function typeEffect() {
    if (typingElement && index < messageText.length) {
        typingElement.textContent += messageText.charAt(index);
        index++;
        setTimeout(typeEffect, 50);
    }
}

typeEffect();


// 💌 Surprise Feature using localStorage
localStorage.setItem("visited", "true");