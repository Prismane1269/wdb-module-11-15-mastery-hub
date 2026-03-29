const navbar = document.querySelector("#siteNavbar");
const form = document.querySelector("#summaryForm");
const teamNameInput = document.querySelector("#teamName");
const seatCountInput = document.querySelector("#seatCount");
const planSelect = document.querySelector("#planSelect");
const formAlert = document.querySelector("#formAlert");

const summaryBadge = document.querySelector("#summaryBadge");
const summaryPlan = document.querySelector("#summaryPlan");
const summaryTitle = document.querySelector("#summaryTitle");
const summaryMessage = document.querySelector("#summaryMessage");
const cleanNameValue = document.querySelector("#cleanNameValue");
const nameLengthValue = document.querySelector("#nameLengthValue");
const promoCodeValue = document.querySelector("#promoCodeValue");
const totalCostValue = document.querySelector("#totalCostValue");

const syncNavbar = () => {
  navbar.classList.toggle("is-scrolled", window.scrollY > 24);
};

const hideAlert = () => {
  formAlert.classList.add("d-none");
  formAlert.textContent = "";
};

const showAlert = (message) => {
  formAlert.textContent = message;
  formAlert.classList.remove("d-none");
};

const buildSummary = () => {
  const rawName = teamNameInput.value;
  const cleanName = rawName.trim();
  const seatCount = Number(seatCountInput.value);
  const selectedOption = planSelect.options[planSelect.selectedIndex];
  const planName = selectedOption.dataset.plan;
  const planPrice = Number(selectedOption.value);

  if (!cleanName) {
    showAlert("Please enter a name so the string transformations have something useful to work with.");
    return;
  }

  if (Number.isNaN(seatCount) || seatCount < 1) {
    showAlert("Seat count must be a valid number greater than zero.");
    return;
  }

  hideAlert();

  const uppercaseBadge = cleanName.toUpperCase();
  const promoStem = cleanName.slice(0, 3).toUpperCase();
  const promoRoll = Math.floor(Math.random() * 90) + 10;
  const promoCode = `${promoStem}-${promoRoll}`;
  const totalCost = seatCount * planPrice;
  const seatWord = seatCount === 1 ? "seat" : "seats";

  summaryBadge.textContent = uppercaseBadge;
  summaryPlan.textContent = planName;
  summaryTitle.textContent = `${cleanName} is set for the ${planName}.`;
  summaryMessage.textContent = `${cleanName}, your ${planName} pass is $${planPrice} per seat, so ${seatCount} ${seatWord} comes to $${totalCost}.`;
  cleanNameValue.textContent = cleanName;
  nameLengthValue.textContent = `${cleanName.length} characters • starts with "${cleanName[0]}"`;
  promoCodeValue.textContent = promoCode;
  totalCostValue.textContent = `$${totalCost}`;
};

window.addEventListener("scroll", syncNavbar);
syncNavbar();

form.addEventListener("submit", (event) => {
  event.preventDefault();
  buildSummary();
});
