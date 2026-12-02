// -----------------------------------------
// PAGE NAVIGATION
// Each gift opens its own page. The Back
// buttons take her back to the gift choices.
// -----------------------------------------
function showPage(pageId) {
  document.querySelectorAll(".page").forEach(function(page) {
    page.classList.remove("active");
  });

  document.getElementById(pageId).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Connect every gift and Back button to its page.
document.querySelectorAll("[data-open]").forEach(function(button) {
  button.addEventListener("click", function() {
    showPage(button.dataset.open);
  });
});

// -----------------------------------------
// YES AND NO BUTTONS
// -----------------------------------------
const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const question = document.getElementById("question");
const questionMessage = document.getElementById("questionMessage");

const noMessages = [
  "Wait... are you sure? 🥺",
  "nah that's not right...",
  "try again 💗",
  "be serious...",
  "okay now you're just playing...",
  "okay last chance..."
];

let noClicks = 0;
let yesScale = 1;

noButton.addEventListener("click", function() {
  questionMessage.textContent = noMessages[noClicks % noMessages.length];
  noClicks += 1;

  // Make YES grow a little each time, without removing the NO button.
  yesScale = Math.min(yesScale + 0.16, 2.1);
  yesButton.style.transform = "scale(" + yesScale + ")";
});

yesButton.addEventListener("click", function() {
  showPage("giftsPage");
});

// -----------------------------------------
// FLOATING HEARTS
// Create a new heart now and then, then
// remove it after it floats off the screen.
// -----------------------------------------
const heartsContainer = document.querySelector(".hearts");

function createHeart() {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = Math.random() > 0.5 ? "♥" : "♡";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (12 + Math.random() * 16) + "px";
  heart.style.animationDuration = (7 + Math.random() * 6) + "s";

  heartsContainer.appendChild(heart);

  window.setTimeout(function() {
    heart.remove();
  }, 14000);
}

createHeart();
window.setInterval(createHeart, 750);
