const photos = [
  {
    label: "",
    src: "imagens/f5.jpeg",
    quote: '"No mundo inteiro pode procurar, amor igual ao dela não vai encontrar.'
  },
  {
    label: "",
    src: "imagens/f6.png",
    quote: '"Entre erros e acertos, ela escolhe amar, um amor verdadeiro dificil de explicar."'
  },
  {
    label: "",
    src: "imagens/f8.png",
    quote: '"Ter o amor dela é viver com direção, um privilégio guardado no coração."'
  },
  {
    label: "",
    src: "imagens/f9.png",
    quote: '"Ela não escreveu um livro, mas viveu cada página ensinado o que é amor."'
  },
  {
    label: "",
    src: "imagens/f10.png",
    quote: '"Uma exemplo de vida que nunca vai se apagar."'
  }
];

const declaration = `Eu posso até não demonstrar o quanto te amo, mas quero que você saiba o quanto você é especial para mim. Tudo o que você viveu na vida me mostrou o quanto é importante não desistir, e que a persistência é a chave de tudo. Você me ensinou a manter sempre pensamentos positivos, mesmo nos momentos difíceis.

Você é essa mulher estressada, mas ao mesmo tempo engraçada, que transforma tudo ao redor e cria uma conexão de amizade única. Quero que você saiba também que eu posso errar nas minhas atitudes ou falar algo que te machuque. Eu não sou o filho perfeito, mas todos os dias eu tento melhorar, acertar mais, e te dar orgulho e alegria.`;

let currentPhoto = 0;
let typingTimer;
let audioContext;

const mainPhoto = document.querySelector("#mainPhoto");
const photoLabel = document.querySelector("#photoLabel");
const photoQuote = document.querySelector("#photoQuote");
const thumbs = document.querySelector("#thumbs");
const prevPhoto = document.querySelector("#prevPhoto");
const nextPhoto = document.querySelector("#nextPhoto");
const quoteDisplay = document.querySelector("#quoteDisplay");
const quoteChips = document.querySelectorAll(".quote-chip");
const record = document.querySelector("#record");
const musicButton = document.querySelector("#musicButton");
const typedDeclaration = document.querySelector("#typedDeclaration");
const replayDeclaration = document.querySelector("#replayDeclaration");
const startMagic = document.querySelector("#startMagic");

function renderThumbs() {
  thumbs.innerHTML = "";
  photos.forEach((photo, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", `Selecionar ${photo.label}`);
    button.innerHTML = `<img src="${photo.src}" alt="">`;
    button.addEventListener("click", () => setPhoto(index));
    thumbs.appendChild(button);
  });
}

function setPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;
  const photo = photos[currentPhoto];
  mainPhoto.style.opacity = "0";

  window.setTimeout(() => {
    mainPhoto.src = photo.src;
    photoLabel.textContent = photo.label;
    photoQuote.textContent = photo.quote;
    mainPhoto.style.opacity = "1";

    [...thumbs.children].forEach((button, thumbIndex) => {
      button.classList.toggle("active", thumbIndex === currentPhoto);
    });
  }, 180);
}

function typeDeclaration() {
  window.clearInterval(typingTimer);
  typedDeclaration.textContent = "";
  let index = 0;

  typingTimer = window.setInterval(() => {
    typedDeclaration.textContent += declaration[index];
    index += 1;

    if (index >= declaration.length) {
      window.clearInterval(typingTimer);
    }
  }, 24);
}

function makeHearts(amount = 18) {
  for (let i = 0; i < amount; i += 1) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = "♥";
    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.fontSize = `${16 + Math.random() * 24}px`;
    heart.style.animationDuration = `${3 + Math.random() * 3}s`;
    heart.style.animationDelay = `${Math.random() * 0.8}s`;
    document.body.appendChild(heart);

    window.setTimeout(() => heart.remove(), 6800);
  }
}

function playSoftMelody() {
  audioContext = audioContext || new AudioContext();
  const notes = [392, 440, 523.25, 493.88, 440, 392, 329.63];
  const now = audioContext.currentTime;

  notes.forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, now + index * 0.18);
    gain.gain.exponentialRampToValueAtTime(0.11, now + index * 0.18 + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.18 + 0.16);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start(now + index * 0.18);
    oscillator.stop(now + index * 0.18 + 0.18);
  });
}

quoteChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    quoteChips.forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");
    quoteDisplay.textContent = chip.textContent;
    makeHearts(8);
  });
});

document.querySelectorAll("[data-target]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(button.dataset.target).scrollIntoView({ behavior: "smooth" });
  });
});

prevPhoto.addEventListener("click", () => setPhoto(currentPhoto - 1));
nextPhoto.addEventListener("click", () => setPhoto(currentPhoto + 1));

musicButton.addEventListener("click", () => {
  record.classList.toggle("playing");
  musicButton.textContent = record.classList.contains("playing") ? "Pausar homenagem" : "Tocar homenagem";
  if (record.classList.contains("playing")) {
    playSoftMelody();
    makeHearts(12);
  }
});

startMagic.addEventListener("click", () => {
  makeHearts(28);
  document.querySelector("#galeria").scrollIntoView({ behavior: "smooth" });
});

replayDeclaration.addEventListener("click", () => {
  typeDeclaration();
  makeHearts(10);
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.24 });

document.querySelectorAll(".timeline-item").forEach((item) => observer.observe(item));

renderThumbs();
setPhoto(0);
typeDeclaration();

window.setInterval(() => setPhoto(currentPhoto + 1), 7000);
