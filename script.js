// =========================
// انتخاب عناصر
// =========================

const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");

const giftBtn = document.getElementById("giftBtn");
const loveBtn = document.getElementById("loveBtn");

const music = document.getElementById("bgMusic");

const typing = document.getElementById("typing");

const hearts = document.getElementById("hearts");

// متن تایپی

const text = `🎂 تولدت مبارک ۱۸ سالگیت مهتا ❤️

امیدوارم همیشه بخندی،
همیشه سالم باشی،
و همیشه مثل اسم قشنگت
مثل ماه بدرخشی 🌙`;

let index = 0;
// =========================
// متن تایپی
// =========================

function typeWriter() {

    if (index < text.length) {

        typing.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeWriter, 70);

    }

}

// =========================
// باز کردن هدیه
// =========================

giftBtn.addEventListener("click", () => {

    // پخش موزیک
    music.play().catch(() => { });

    // مخفی شدن صفحه اول
    page1.style.opacity = "0";
    page1.style.pointerEvents = "none";

    // نمایش صفحه دوم
    page2.style.opacity = "1";
    page2.style.pointerEvents = "auto";

    // پاک کردن متن قبلی
    typing.innerHTML = "";
    index = 0;

    // شروع تایپ
    setTimeout(typeWriter, 600);

});// =========================
// ❤️ ساخت قلب
// =========================

function createHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.className = "heart";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.bottom = "-30px";

    heart.style.fontSize = (20 + Math.random() * 25) + "px";

    heart.style.pointerEvents = "none";

    heart.style.transition = "all 6s linear";

    hearts.appendChild(heart);

    setTimeout(() => {

        heart.style.bottom = "110vh";

        heart.style.opacity = "0";

        heart.style.transform =
            `translateX(${Math.random() * 200 - 100}px) rotate(${Math.random() * 720}deg)`;

    }, 50);

    setTimeout(() => {

        heart.remove();

    }, 6000);

}

// هر ۳۵۰ میلی‌ثانیه یک قلب
setInterval(createHeart, 350);

// =========================
// ❤️ دکمه دوستت دارم
// =========================

loveBtn.addEventListener("click", () => {

    for (let i = 0; i < 40; i++) {

        setTimeout(createHeart, i * 80);

    }

});// =========================
// ✨ افکت سه‌بعدی کارت
// =========================

const glass = document.querySelector(".glass");

document.addEventListener("mousemove", (e) => {

    if (!glass) return;

    const x = (window.innerWidth / 2 - e.clientX) / 35;
    const y = (window.innerHeight / 2 - e.clientY) / 35;

    glass.style.transform =
        `rotateY(${-x}deg) rotateX(${y}deg)`;

});

// =========================
// 🎉 کانفتی ساده
// =========================

function createConfetti() {

    const confetti = document.createElement("div");

    confetti.innerHTML = "🎉";

    confetti.style.position = "fixed";
    confetti.style.left = Math.random() * window.innerWidth + "px";
    confetti.style.top = "-30px";
    confetti.style.fontSize = (18 + Math.random() * 20) + "px";
    confetti.style.transition = "all 5s linear";
    confetti.style.pointerEvents = "none";
    confetti.style.zIndex = "9999";

    document.body.appendChild(confetti);

    setTimeout(() => {

        confetti.style.top = "110vh";
        confetti.style.transform =
            `rotate(${Math.random() * 720}deg)`;

    }, 50);

    setTimeout(() => {

        confetti.remove();

    }, 5000);

}

// هنگام باز شدن هدیه
giftBtn.addEventListener("click", () => {

    for (let i = 0; i < 40; i++) {

        setTimeout(createConfetti, i * 80);

    }

});// 🎈 ساخت بادکنک

function createBalloon() {

    const balloon = document.createElement("div");

    balloon.className = "balloon";

    const emojis = ["🎈", "🎈", "🎈", "🎈", "🎈"];

    balloon.innerHTML =
        emojis[Math.floor(Math.random() * emojis.length)];

    balloon.style.left =
        Math.random() * window.innerWidth + "px";

    balloon.style.animationDuration =
        (8 + Math.random() * 6) + "s";

    document.getElementById("balloons").appendChild(balloon);

    setTimeout(() => {

        balloon.remove();

    }, 15000);

}

setInterval(createBalloon, 1200);
// 🎆 آتش بازی

function firework() {

    const colors = ["🎆", "✨", "💥", "🌟", "💖"];

    for (let i = 0; i < 18; i++) {

        const fw = document.createElement("div");

        fw.className = "firework";

        fw.innerHTML =
            colors[Math.floor(Math.random() * colors.length)];

        fw.style.left =
            (window.innerWidth / 2 + (Math.random() - 0.5) * 500) + "px";

        fw.style.top =
            (window.innerHeight / 2 + (Math.random() - 0.5) * 350) + "px";

        document.body.appendChild(fw);

        setTimeout(() => {

            fw.remove();

        }, 1400);

    }

}// =========================
// 💌 نامه عاشقانه
// =========================

const letterOverlay = document.getElementById("letterOverlay");
const closeLetter = document.getElementById("closeLetter");

// باز شدن نامه

loveBtn.addEventListener("click", () => {

    letterOverlay.classList.add("show");

});

// بستن نامه

closeLetter.addEventListener("click", () => {

    letterOverlay.classList.remove("show");

});

// بستن با کلیک روی پس‌زمینه

letterOverlay.addEventListener("click", (e) => {

    if (e.target === letterOverlay) {

        letterOverlay.classList.remove("show");

    }

});