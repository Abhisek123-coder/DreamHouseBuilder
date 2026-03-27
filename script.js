// Smooth scroll for navbar
document.querySelectorAll("nav ul li").forEach((item, index) => {
    item.addEventListener("click", () => {
        const sections = ["hero", "about", "contact"];
        document.querySelector("." + sections[index])?.scrollIntoView({
            behavior: "smooth"
        });
    });
});


// Button click animation
const btn = document.querySelector("button");

btn.addEventListener("click", () => {
    btn.innerText = "Processing...";
    btn.style.background = "#00ffcc";

    setTimeout(() => {
        btn.innerText = "Request Sent ✔";
        btn.style.background = "#4CAF50";
    }, 1500);
});


// Fade-in animation on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = "translateY(0)";
        }
    });
});

document.querySelectorAll(".glass").forEach((el) => {
    el.style.opacity = 0;
    el.style.transform = "translateY(50px)";
    el.style.transition = "all 0.8s ease";
    observer.observe(el);
});


// Mouse move parallax effect
document.addEventListener("mousemove", (e) => {
    const x = (window.innerWidth / 2 - e.pageX) / 30;
    const y = (window.innerHeight / 2 - e.pageY) / 30;

    document.querySelector(".container").style.transform =
        `rotateY(${x}deg) rotateX(${y}deg)`;
});


// Dynamic typing effect (AI style)
const text = "Build Your Dream House";
let i = 0;

function typeEffect() {
    if (i < text.length) {
        document.querySelector(".hero h2").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeEffect, 60);
    }
}

document.querySelector(".hero h2").innerHTML = "";
typeEffect();
// Booking form handling
document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    alert("Your request has been submitted! Our engineer will contact you soon.");

    this.reset();
});