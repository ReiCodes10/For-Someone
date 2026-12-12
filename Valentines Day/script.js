// ==========================================
// SCREEN NAVIGATION
// ==========================================

const welcomeScreen = document.getElementById("welcomeScreen");
const questionScreen = document.getElementById("questionScreen");
const seeMessageBtn = document.getElementById("seeMessageBtn");

seeMessageBtn.addEventListener("click", () => {

    welcomeScreen.classList.add("hidden");
    questionScreen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ==========================================
// COUNTDOWN
// ==========================================

const countdownElement = document.getElementById("countdown");

const targetDate = new Date(
    "2028-01-11T00:00:00+08:00"
).getTime();

function updateCountdown() {

    if (!countdownElement) return;

    const now = Date.now();
    const distance = targetDate - now;

    if (distance <= 0) {
        countdownElement.innerHTML = "OUR SPECIAL DAY IS HERE! 💚";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    countdownElement.innerHTML = `
        <div class="countdown-items">
            <span>${days}<small>Days</small></span>
            <span>${hours}<small>Hours</small></span>
            <span>${minutes}<small>Minutes</small></span>
            <span>${seconds}<small>Seconds</small></span>
        </div>
    `;
}

updateCountdown();
setInterval(updateCountdown, 1000);


// ==========================================
// NO BUTTON
// ==========================================

const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("click", () => {

    noBtn.textContent = "Why did you pick no? 🥺";
    noBtn.disabled = true;

    setTimeout(() => {
        noBtn.textContent = "NO 💔";
        noBtn.disabled = false;
    }, 1500);

});


// ==========================================
// YES BUTTON
// ==========================================

const yesBtn = document.getElementById("yesBtn");

yesBtn.addEventListener("click", () => {
    window.location.href = "yes.html";
});


// ==========================================
// RANDOM MESSAGES
// ==========================================

const messages = [
    "Rizhelle, you make ordinary days special. 💚",
    "I hope I can make you smile every day. 🥹",
    "A little courage, a sincere intention, and a big smile. 💗",
    "Ikaw ang dahilan kung bakit espesyal ang araw na ito. 🌷",
    "Sana mabigyan mo ako ng pagkakataon. 💙",
    "No pressure, Rizhelle. I just wanted you to know. 💐",
    "You're someone worth making an effort for. 💚"
];

const messageButton = document.getElementById("messageBtn");
const message = document.getElementById("message");

messageButton.addEventListener("click", () => {

    const randomMessage =
        messages[Math.floor(Math.random() * messages.length)];

    message.textContent = randomMessage;

});


// ==========================================
// FLOATING HEARTS
// ==========================================

const floatingEmojis = [
    "💚", "💙", "💗", "💕", "✨", "🌷"
];

function createFloatingEmoji() {

    const emoji = document.createElement("span");

    emoji.className = "floating-heart";

    emoji.textContent =
        floatingEmojis[
            Math.floor(Math.random() * floatingEmojis.length)
        ];

    emoji.style.left = Math.random() * 100 + "vw";
    emoji.style.animationDuration =
        (4 + Math.random() * 4) + "s";

    emoji.style.fontSize =
        (15 + Math.random() * 20) + "px";

    document.body.appendChild(emoji);

    setTimeout(() => {
        emoji.remove();
    }, 8000);

}

setInterval(createFloatingEmoji, 700);