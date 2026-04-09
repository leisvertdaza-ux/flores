// Esperar a que cargue toda la página
window.addEventListener("DOMContentLoaded", () => {

  const btn = document.getElementById("entrarBtn");
  const portada = document.getElementById("portada");
  const universo = document.getElementById("universo");

  // 👉 ENTRAR AL UNIVERSO
  btn.addEventListener("click", () => {
    portada.classList.remove("activa");
    universo.classList.add("activa");
    iniciarUniverso();
    activarCorazonesMouse();
  });

});

// ================= UNIVERSO =================
function iniciarUniverso() {

  const universo = document.getElementById("universo");

  const elementos = [
    "💖","🌸","🌹","💕","😍","✨","💐","🥰","🌺","💘","🌷","💞","❤️","🌼","🌻"
  ];

  const frases = [
    "Te pienso más de lo que imaginas 💖",
    "Me haces sonreír sin razón 🌸",
    "Contigo todo se siente bonito 💕",
    "Eres mi lugar favorito ✨",
    "Si sonríes, mi día mejora ❤️",
    "Me encanta coincidir contigo 💫",
    "Eres una casualidad hermosa 🌷",
    "Tu sonrisa ilumina mi mundo 🌼",
    "Quiero verte feliz siempre 💞",
    "Desde que llegaste todo cambió 💘",
    "Eres mi pensamiento favorito 🥰",
    "Me gusta cuando hablo contigo 💐",
    "Eres más especial de lo que crees 🌹",
    "Siempre encuentro paz contigo 🌺",
    "Mi día mejora cuando apareces 💖",
    "No sabía que alguien podía gustarme tanto ❤️",
    "Tu presencia hace todo mejor ✨",
    "Eres esa persona que alegra mis días 🌸",
    "Si esto es un sueño, no quiero despertar 💕",
    "Simplemente me encantas 💞"
  ];

  // Emojis flotando
  setInterval(() => {
    const el = document.createElement("div");
    el.className = "elemento";
    el.innerText = elementos[Math.floor(Math.random()*elementos.length)];

    el.style.left = Math.random()*100 + "vw";
    el.style.animationDuration = (4 + Math.random()*4) + "s";

    universo.appendChild(el);

    setTimeout(() => el.remove(), 9000);
  }, 250);

  // Frases románticas
  setInterval(() => {
    const frase = document.createElement("div");
    frase.className = "elemento";
    frase.innerText = frases[Math.floor(Math.random()*frases.length)];
    frase.style.fontSize = "20px";
    frase.style.left = Math.random()*80 + "vw";
    frase.style.animationDuration = "10s";

    universo.appendChild(frase);

    setTimeout(() => frase.remove(), 11000);
  }, 1500);
}

// ================= ❤️ CORAZONES DEL MOUSE =================
function activarCorazonesMouse() {

  document.addEventListener("mousemove", (e) => {

    const corazon = document.createElement("div");
    corazon.className = "corazon";
    corazon.innerText = "💖";

    corazon.style.left = e.clientX + "px";
    corazon.style.top = e.clientY + "px";

    document.body.appendChild(corazon);

    setTimeout(() => corazon.remove(), 1000);
  });
}