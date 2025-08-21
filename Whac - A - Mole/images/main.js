let score = 0;
let time = 0;
let currentMoleIndex = null;
let isGameStart = false;

const holes = document.querySelectorAll(".hole");
const scoreText = document.querySelector(".num");
const startBtn = document.querySelector(".startBtn");
const timerSec = document.querySelector(".time-sec");

for (let i = 0; i < holes.length; i++) {
  const mole = document.createElement("div");
  mole.style.display = "none";
  mole.className = "mole";
  mole.id = i;

  mole.addEventListener("click", () => {
    mole.style.backgroundImage = "url('./images/mole_dead.png')";
    score += 1;
    scoreText.textContent = score;
    setTimeout(() => {
      mole.style.display = "none";
      currentMoleIndex = null;
      showRandomMole();
      mole.style.backgroundImage = 'url("./images/mole.png")';
    }, 500);
  });

  holes[i].appendChild(mole);
}

function showRandomMole() {
  if (currentMoleIndex === null) {
    const moleIndex = Math.floor(Math.random() * holes.length);
    currentMoleIndex = moleIndex;
    const moles = document.querySelectorAll(".mole");
    moles[moleIndex].style.display = "block";
  }
}

startBtn.addEventListener("click", () => {
  if (isGameStart) return;

  score = 0;
  scoreText.textContent = score;
  document.querySelectorAll(".mole").forEach((mole) => {
    mole.style.display = "none";
    mole.style.backgroundImage = 'url("./images/mole.png")';
  });
  currentMoleIndex = null;

  const timer = setInterval(() => {
    if (time === 10) {
      clearInterval(timer);
      alert(`Game over ${score}`);
      score = 0;
      scoreText.textContent = score;
      time = 0;
      timerSec.textContent = time;
      isGameStart = false;
    } else {
      time = time + 1;
      timerSec.textContent = time;
    }
  }, 1000);

  showRandomMole();
});