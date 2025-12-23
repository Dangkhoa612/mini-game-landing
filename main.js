const MAX_TURN = 3;
let turn = Number(localStorage.getItem("turn")) || 0;
const rewards = [
  { img: "image/Vang.png", rate: 15, type: "win" },
  { img: "image/Co4la.png", rate: 85, type: "lose" },
];
function getRandomReward() {
  const total = rewards.reduce((sum, r) => sum + r.rate, 0);
  let rand = Math.random() * total;

  for (const r of rewards) {
    if (rand < r.rate) return r;
    rand -= r.rate;
  }
}

function flipCard(card) {
  if (turn >= MAX_TURN) {
    showModal("limitModal");
    return;
  }

  if (card.classList.contains("flipped")) return;

  turn++;
  localStorage.setItem("turn", turn);

  const reward = getRandomReward();

  const backImg = card.querySelector(".card-back img");
  backImg.src = reward.img;

  card.classList.add("flipped");
  card.style.pointerEvents = "none";

  setTimeout(() => {
    reward.type === "win" ? showModal("winModal") : showModal("modal");
  }, 600);
}

function showModal(id) {
  document.getElementById(id).classList.add("show");
}

function closeModal() {
  document
    .querySelectorAll(".modal")
    .forEach((m) => m.classList.remove("show"));
}

function openRuleModal() {
  showModal("ruleModal");
}

function closeRuleModal() {
  document.getElementById("ruleModal").classList.remove("show");
}
