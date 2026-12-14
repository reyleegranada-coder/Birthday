const BIRTHDAY_CONFIG = {
  photoOneUrl: "https://izgqukreseukzilaumyh.supabase.co/storage/v1/object/sign/Birthday%20photo/IMG_20260902_160902_719.jpg?token=eyJraWQiOiIwNWNlZmRmNi0yNmUxLTRkNmUtOWEwYS0yYTY4ZTNkNDgyMDAiLCJhbGciOiJFUzI1NiJ9.eyJ1cmwiOiJCaXJ0aGRheSBwaG90by9JTUdfMjAyNjA5MDJfMTYwOTAyXzcxOS5qcGciLCJzY29wZSI6ImRvd25sb2FkIiwiaWF0IjoxNzk3MjQ2OTMxLCJleHAiOjE4Mjg3ODI5MzF9.4cpMEG-NwKGXHd6gjdRauLX1WZaeOLroHUL3e_AUnfiN2vaGFAc_IDZQkE54BSYUcG7cj8ULAFUtoXTppsZBrQ",
  photoOneCaption: "Our Favorite Memory ❤️",

  photoTwoUrl: "https://izgqukreseukzilaumyh.supabase.co/storage/v1/object/sign/Birthday%20photo/Messenger_creation_F888521D-365D-43BB-B590-037A6567F1F3.jpeg?token=eyJraWQiOiIwNWNlZmRmNi0yNmUxLTRkNmUtOWEwYS0yYTY4ZTNkNDgyMDAiLCJhbGciOiJFUzI1NiJ9.eyJ1cmwiOiJCaXJ0aGRheSBwaG90by9NZXNzZW5nZXJfY3JlYXRpb25fRjg4ODUyMUQtMzY1RC00M0JCLUI1OTAtMDM3QTY1NjdGMUYzLmpwZWciLCJzY29wZSI6ImRvd25sb2FkIiwiaWF0IjoxNzk3MjQ3MTMzLCJleHAiOjE4Mjg3ODMxMzN9.PyObPwOCzHEnHh7141bdR4t37lpL9i4yYFR0Zx00Cfsg_22r5iKoIH3MMoi6XNobx8Z8rsmBGGnhZ-Wx4zSzVA",
  photoTwoCaption: "Forever & Always 🩷",

  musicUrl: "https://izgqukreseukzilaumyh.supabase.co/storage/v1/object/sign/Birthdaysong/Billie%20Eilish%20-%20BIRDS%20OF%20A%20FEATHER%20(Official%20Music%20Video).mp3?token=eyJraWQiOiIwNWNlZmRmNi0yNmUxLTRkNmUtOWEwYS0yYTY4ZTNkNDgyMDAiLCJhbGciOiJFUzI1NiJ9.eyJ1cmwiOiJCaXJ0aGRheXNvbmcvQmlsbGllIEVpbGlzaCAtIEJJUkRTIE9GIEEgRkVBVEhFUiAoT2ZmaWNpYWwgTXVzaWMgVmlkZW8pLm1wMyIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3OTcyNTA5MzUsImV4cCI6MTgyODc4NjkzNX0.sSePAHPumksEinod1CiOPpRNQAKug8JdwLvjAAzy3ZLk3JC5dQDrEu0PmQJ9pjPWF9KaEsoZxybb85t1WgKTmg",

  defaultMessage: `Helloooo my loveee,HAPPY BIRTHDAY!, Ang saya ko kasi kaarawan mo na, Nagpapasalamat lang ako sa mga bagay na inaalala moko pinapasaya moko, kaya ang ikaw dahilan kung bakit minsan Ang saya ko, minsan napapangiti ako ng dahil sayo, maraming salamat sa pag-intindi sakin at ating RS at sa mga simpleng bagay na nililibre moko na dapat ikaw yung nililibre ko hehe, and isa sa mga nagustuhan kung pangyayari sating dalawa is yung kapag gumagala tayo sa UP diliman, siguro  nakadalawang date na tayo doon and yun yung nagustuhan ko kasi sinasamahan moko at sa tuwing nagpapasaya moko napapatuwa moko at yung pagmamahal mo sakin, sobrang na appreciate ko yung pagmamahal mo sakin lovee, And ang i-wish ko o ang pinapangarap ko para sayo is sana nasa tamang kang kalagayan ka at Hindi ka magkaroon ng sobrang malala na sakit at nasa tamang kalusugan at palaging ligtas ayan yung wish ko para sayo lovee kasi sa ngayon mahirap na magkasakit at mahirap nadin kung hindi ka safe kaya sana palagi kang safe at palagi kang healthy at may lakas, ingat ka palagi Mahal andito lang ako mahal na mahal kita! Mwuahhhhhh! Iloveeyousomuch my lovee, HAPPY BIRTHDAY!


Rhai lee A Granada`
};

const fxLayer = document.getElementById("fxLayer");
const candleBtn = document.getElementById("candleBtn");
const flame = document.getElementById("flame");
const flameAura = document.getElementById("flameAura");
const smokeContainer = document.getElementById("smokeContainer");
const cakeWrapper = document.getElementById("cakeWrapper");
const instructionText = document.getElementById("instructionText");
const surprisePanel = document.getElementById("surprisePanel");
const replayFxBtn = document.getElementById("replayFxBtn");
const relightBtn = document.getElementById("relightBtn");
const musicToggleBtn = document.getElementById("musicToggleBtn");
const photoOne = document.getElementById("photoOne");
const photoTwo = document.getElementById("photoTwo");
const captionOne = document.getElementById("captionOne");
const captionTwo = document.getElementById("captionTwo");
const savedMessagePreview = document.getElementById("savedMessagePreview");

let bgMusic = null;
try {
  if (BIRTHDAY_CONFIG.musicUrl) {
    bgMusic = new Audio(BIRTHDAY_CONFIG.musicUrl);
    bgMusic.loop = true;
    bgMusic.volume = 0.65;
    bgMusic.preload = "auto";
  }
} catch (err) {
  bgMusic = null;
}

let isBlownOut = false;

function fallbackSvgDataUrl(label) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600"><rect width="600" height="600" fill="#ffe0ec"/><text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#9e1545" font-family="sans-serif" font-size="28" font-weight="bold">${label}</text><text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle" fill="#c92a63" font-family="sans-serif" font-size="18">Supabase Photo</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function attachImageFallback(imgEl, fallbackLabel) {
  if (!imgEl) return;
  imgEl.addEventListener("error", () => {
    if (!imgEl.dataset.fallbackApplied) {
      imgEl.dataset.fallbackApplied = "true";
      imgEl.src = fallbackSvgDataUrl(fallbackLabel);
    }
  });
}

function initContent() {
  surprisePanel?.classList.add("hidden");
  replayFxBtn?.classList.add("hidden");
  relightBtn?.classList.add("hidden");
  musicToggleBtn?.classList.add("hidden");

  attachImageFallback(photoOne, "Memory 1 ❤️");
  attachImageFallback(photoTwo, "Memory 2 🩷");

  if (photoOne && BIRTHDAY_CONFIG.photoOneUrl) photoOne.src = BIRTHDAY_CONFIG.photoOneUrl;
  if (captionOne) captionOne.textContent = BIRTHDAY_CONFIG.photoOneCaption;
  if (photoTwo && BIRTHDAY_CONFIG.photoTwoUrl) photoTwo.src = BIRTHDAY_CONFIG.photoTwoUrl;
  if (captionTwo) captionTwo.textContent = BIRTHDAY_CONFIG.photoTwoCaption;
  if (savedMessagePreview) savedMessagePreview.textContent = BIRTHDAY_CONFIG.defaultMessage;
}

function spawnSmoke() {
  if (!smokeContainer) return;
  for (let i = 0; i < 8; i++) {
    setTimeout(() => {
      const puff = document.createElement("span");
      puff.className = "smoke-puff";
      puff.style.setProperty("--drift", `${(Math.random() - 0.5) * 42}px`);
      smokeContainer.appendChild(puff);
      puff.addEventListener("animationend", () => puff.remove());
    }, i * 130);
  }
}

function launchCelebration(count = 36) {
  if (!fxLayer) return;
  const icons = ["❤️", "🩷", "💖", "💗", "🌹", "🎀", "💘", "✨"];
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "floating-particle";
    el.textContent = icons[Math.floor(Math.random() * icons.length)];
    el.style.left = `${Math.random() * 94 + 3}%`;
    el.style.setProperty("--drift", `${(Math.random() - 0.5) * 120}px`);
    el.style.animationDuration = `${2.3 + Math.random() * 1.8}s`;
    el.style.animationDelay = `${Math.random() * 0.45}s`;
    fxLayer.appendChild(el);
    el.addEventListener("animationend", () => el.remove());
  }
}

function triggerCakePop(count = 36) {
  cakeWrapper?.classList.remove("celebrate");
  void cakeWrapper?.offsetWidth;
  cakeWrapper?.classList.add("celebrate");
  launchCelebration(count);
}

function blowOutCandle() {
  if (!isBlownOut) {
    isBlownOut = true;
    flame?.classList.add("blown-out");
    flameAura?.classList.add("blown-out");
    spawnSmoke();

    if (instructionText) {
      instructionText.textContent = "Happy Birthday, My Lovee! ❤️ Scroll down to read your letter";
    }

    if (bgMusic) {
      bgMusic.play().then(() => {
        if (musicToggleBtn) musicToggleBtn.textContent = "🎵 Pause Music";
      }).catch(() => {
        if (musicToggleBtn) musicToggleBtn.textContent = "🎵 Play Music";
      });
    }

    surprisePanel?.classList.remove("hidden");
    replayFxBtn?.classList.remove("hidden");
    relightBtn?.classList.remove("hidden");
    musicToggleBtn?.classList.remove("hidden");

    setTimeout(() => {
      surprisePanel?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 550);
  }

  triggerCakePop(36);
}

function relightCandle() {
  isBlownOut = false;
  flame?.classList.remove("blown-out");
  flameAura?.classList.remove("blown-out");
  if (instructionText) {
    instructionText.textContent = "Tap the candle flame to blow it out & unlock your surprise";
  }
  triggerCakePop(18);
}

candleBtn?.addEventListener("click", blowOutCandle);
candleBtn?.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    blowOutCandle();
  }
});

replayFxBtn?.addEventListener("click", () => {
  triggerCakePop(30);
});

relightBtn?.addEventListener("click", relightCandle);

musicToggleBtn?.addEventListener("click", () => {
  if (!bgMusic) return;
  if (bgMusic.paused) {
    bgMusic.play().then(() => {
      musicToggleBtn.textContent = "🎵 Pause Music";
    }).catch(() => {});
  } else {
    bgMusic.pause();
    musicToggleBtn.textContent = "🎵 Play Music";
  }
});

initContent();
