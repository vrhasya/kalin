const stories = [
  "hai, kenalin nama asli gue Karin, tapi orang-orang manggil gue Kalin",
  "kenapa Kalin? karena waktu kecil gue cadel R",
  "gue cewek tinggi, tinggi gue di atas 170 cm",
  "gue suka olahraga, terutama basket, lari, dan badminton",
  "gue juga suka gambar dan ngelukis pemandangan secara on the spot",
  "gue suka banget pantai, apalagi hunting sunrise",
  "gue juga suka nyolong lengkeng sama telur MBG",
  "dan kata temen-temen gue, gue aneh karena suka makan anggur yang dikupasin 😹💖"
];

const scenes = {
  intro: document.getElementById("introScene"),
  story: document.getElementById("storyScene"),
  question: document.getElementById("questionScene"),
  gallery: document.getElementById("galleryScene")
};
const storyTitle = document.getElementById("storyTitle");
const storyCount = document.getElementById("storyCount");
const storyProgress = document.getElementById("storyProgress");
const nextButton = document.getElementById("nextButton");
const audio = document.getElementById("audio");
const musicButton = document.getElementById("musicButton");
const musicLabel = document.getElementById("musicLabel");
const gallery = document.getElementById("gallery");
const photos = [...gallery.querySelectorAll(".photo-card")];
const dots = document.getElementById("galleryDots");
let storyIndex = 0;
let musicPlaying = false;

function showScene(name) {
  Object.entries(scenes).forEach(([key, scene]) => {
    const active = key === name;
    scene.hidden = !active;
    scene.classList.toggle("active", active);
  });
}

function renderStory() {
  storyTitle.textContent = stories[storyIndex];
  storyCount.textContent = String(storyIndex + 1).padStart(2, "0") + " / " + String(stories.length).padStart(2, "0");
  storyProgress.style.width = ((storyIndex + 1) / stories.length * 100) + "%";
  nextButton.innerHTML = storyIndex === stories.length - 1 ? 'selesai <span>♡</span>' : 'lanjut <span>→</span>';
}

function syncMusicState(playing) {
  musicPlaying = playing;
  musicButton.setAttribute("aria-pressed", String(playing));
  musicButton.setAttribute("aria-label", playing ? "Matikan musik" : "Putar musik");
  musicLabel.textContent = playing ? "music on" : "music off";
}

function startMusicFromUserGesture() {
  // Keep play() in the original tap/click call stack for mobile autoplay policies.
  audio.muted = false;
  audio.volume = 0.85;
  const playback = audio.play();

  if (playback && typeof playback.then === "function") {
    playback.then(() => {
      syncMusicState(true);
      musicLabel.textContent = "music on";
    }).catch(error => {
      syncMusicState(false);
      musicLabel.textContent = error && error.name === "NotAllowedError"
        ? "tap music to play"
        : "music unavailable";
      console.error("Kalin audio playback failed:", error);
    });
  }
}

audio.addEventListener("playing", () => syncMusicState(true));
audio.addEventListener("pause", () => syncMusicState(false));
audio.addEventListener("error", () => {
  syncMusicState(false);
  musicLabel.textContent = "audio error";
  console.error("Kalin audio could not be loaded:", audio.error);
});

document.getElementById("startButton").addEventListener("click", () => {
  startMusicFromUserGesture();
  storyIndex = 0;
  renderStory();
  showScene("story");
});
nextButton.addEventListener("click", () => {
  if (storyIndex < stories.length - 1) {
    storyIndex += 1;
    renderStory();
  } else {
    showScene("question");
  }
});

const noButton = document.getElementById("noButton");
const answerArea = document.getElementById("answerArea");
function dodgeNoButton() {
  const area = answerArea.getBoundingClientRect();
  const button = noButton.getBoundingClientRect();
  const maxX = Math.max(0, area.width - button.width);
  const maxY = 80;
  const x = Math.random() * maxX - maxX / 2;
  const y = (Math.random() * maxY) - maxY / 2;
  noButton.style.transform = `translate(${x}px, ${y}px)`;
}
noButton.addEventListener("pointerenter", dodgeNoButton);
noButton.addEventListener("click", dodgeNoButton);
document.getElementById("yesButton").addEventListener("click", () => showScene("gallery"));

function renderDots() {
  dots.innerHTML = "";
  photos.forEach((photo, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = index === 0 ? "active" : "";
    dot.setAttribute("aria-label", "Lihat foto " + (index + 1));
    dot.addEventListener("click", () => photo.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" }));
    dots.appendChild(dot);
  });
}
function activePhotoIndex() {
  const center = gallery.scrollLeft + gallery.clientWidth / 2;
  let closest = 0;
  let distance = Infinity;
  photos.forEach((photo, index) => {
    const photoCenter = photo.offsetLeft + photo.offsetWidth / 2;
    const currentDistance = Math.abs(center - photoCenter);
    if (currentDistance < distance) { distance = currentDistance; closest = index; }
  });
  return closest;
}
function updateGalleryState() {
  const index = activePhotoIndex();
  document.getElementById("photoCount").textContent = String(index + 1).padStart(2, "0") + " / " + String(photos.length).padStart(2, "0");
  [...dots.children].forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === index));
}
function movePhoto(direction) {
  const index = activePhotoIndex();
  const next = Math.max(0, Math.min(photos.length - 1, index + direction));
  photos[next].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
}
document.getElementById("prevPhoto").addEventListener("click", () => movePhoto(-1));
document.getElementById("nextPhoto").addEventListener("click", () => movePhoto(1));
gallery.addEventListener("scroll", updateGalleryState, { passive: true });
gallery.addEventListener("keydown", event => {
  if (event.key === "ArrowRight") movePhoto(1);
  if (event.key === "ArrowLeft") movePhoto(-1);
});
renderDots();
updateGalleryState();

musicButton.addEventListener("click", () => {
  if (musicPlaying) {
    audio.pause();
    syncMusicState(false);
    return;
  }
  startMusicFromUserGesture();
});

document.getElementById("replayButton").addEventListener("click", () => {
  storyIndex = 0;
  renderStory();
  gallery.scrollTo({ left: 0, behavior: "instant" });
  updateGalleryState();
  showScene("intro");
});

if ("ResizeObserver" in window) {
  const observer = new ResizeObserver(updateGalleryState);
  observer.observe(gallery);
}