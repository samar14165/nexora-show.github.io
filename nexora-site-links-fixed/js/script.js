document.documentElement.classList.add("js");

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const header = document.querySelector(".header");

function setMenu(open) {
    navLinks.classList.toggle("active", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.textContent = open ? "✕" : "☰";
}

menuBtn.addEventListener("click", () => setMenu(!navLinks.classList.contains("active")));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
document.addEventListener("click", e => { if (!header.contains(e.target)) setMenu(false); });

/* header shadow */
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* reveal on scroll */
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
        entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    reveals.forEach(el => io.observe(el));
} else {
    reveals.forEach(el => el.classList.add("in"));
}
requestAnimationFrame(() => document.querySelector(".hero").classList.add("ready"));

/* active nav link */
const links = [...navLinks.querySelectorAll("a")];
const sections = links.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
if ("IntersectionObserver" in window) {
    const so = new IntersectionObserver((entries) => {
        entries.forEach(en => {
            if (en.isIntersecting) {
                links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
            }
        });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(s => so.observe(s));
}

/* year */
document.getElementById("year").textContent = new Date().getFullYear();

/* contact form -> opens the visitor's email app (no backend needed) */
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");
const TO = "samarabdelshakour2@gmail.com";

form.addEventListener("submit", e => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const ok = {
        name: name.length >= 2,
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
        message: message.length >= 10
    };
    ["name", "email", "message"].forEach(k => form[k].setAttribute("aria-invalid", String(!ok[k])));
    status.className = "form-status";
    if (!ok.name || !ok.email || !ok.message) {
        status.classList.add("error");
        status.textContent = !ok.name ? "Please enter your name." : !ok.email ? "Please enter a valid email." : "Please write at least 10 characters.";
        return;
    }
    const subject = encodeURIComponent("Project inquiry from " + name);
    const body = encodeURIComponent(message + "\n\n— " + name + " (" + email + ")");
    status.textContent = "Opening your email app…";
    window.location.href = "mailto:" + TO + "?subject=" + subject + "&body=" + body;
    form.reset();
});
