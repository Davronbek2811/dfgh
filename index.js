const links = document.querySelectorAll(".nav-link");
links.forEach(link => {
    link.addEventListener("click", () => {
        links.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
    });
});
const thumbs = document.querySelectorAll(".thumb");
const personImg = document.getElementById("personImg");
const personName = document.getElementById("personName");
const personRole = document.getElementById("personRole");
const personText = document.getElementById("personText");
thumbs.forEach(thumb => {
    thumb.addEventListener("click", () => {
        personImg.src = thumb.dataset.img;
        personName.textContent = thumb.dataset.name;
        personRole.textContent = thumb.dataset.role;
        personText.textContent = thumb.dataset.text;
    });
});

document.getElementById("loginBtn").addEventListener("click", () => {
    window.location.href = "./singin.html";
});

document.getElementById("signInBtn").addEventListener("click", () => {
    window.location.href = "./login.html";
});

const slider = document.querySelector(".your-slider-class"); // slider elementini aniqlang
const scrollAmount = 300; // kerakli miqdorni belgilang


const monthlys = document.getElementById('monthly');
const annually = document.getElementById('annually');

monthlys.addEventListener('click', () => {
    monthlys.classList.add(...);
    annuallys.classList.remove(...); ❌
});

const monthly = document.getElementById('monthly');
const annually = document.getElementById('annually');

monthly.addEventListener('click', () => {
    monthlys.classList.add('bg-red-500', 'text-white');
    annually.classList.remove('bg-red-500', 'text-white');
});

annually.addEventListener('click', () => {
    annually.classList.add('bg-red-500', 'text-white');
    monthly.classList.remove('bg-red-500', 'text-white');
});

let index = 0;   // slider uchun
let indexs = 0;  // mobile uchun
