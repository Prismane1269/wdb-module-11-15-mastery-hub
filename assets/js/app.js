import { masteryData } from "./content/mastery-data.js";

const phaseNav = document.querySelector("#phaseNav");
const phaseSections = document.querySelector("#phaseSections");
const overviewStrip = document.querySelector("#overviewStrip");
const heroLede = document.querySelector("#heroLede");
const progressFill = document.querySelector("#progressFill");
const progressLabel = document.querySelector("#progressLabel");
const topicSearch = document.querySelector("#topicSearch");
const mobileToggle = document.querySelector("#mobileToggle");

const storageKey = "wdb-module-11-15-progress";
const completionState = JSON.parse(localStorage.getItem(storageKey) || "{}");

const makeOverviewCard = ({ label, value }) => `
  <article class="overview-card">
    <span>${label}</span>
    <strong>${value}</strong>
  </article>
`;

const renderPhaseNav = () => {
  phaseNav.innerHTML = masteryData.phases
    .map(
      (phase, index) => `
        <li>
          <a class="nav-item ${completionState[phase.id] ? "is-complete" : ""}" href="#${phase.id}" data-phase-link="${phase.id}">
            <span class="nav-index">${index}</span>
            <span class="nav-text">
              <strong>${phase.navTitle}</strong>
              <small>${phase.navHint}</small>
            </span>
            <span class="nav-status" aria-hidden="true"></span>
          </a>
        </li>
      `
    )
    .join("");
};

const renderPhases = () => {
  phaseSections.innerHTML = masteryData.phases
    .map(
      (phase) => `
        <section class="phase-section" id="${phase.id}" data-phase-section>
          <header class="section-header">
            <p class="eyebrow">${phase.eyebrow}</p>
            <h2>${phase.title}</h2>
            <p class="section-copy">${phase.lede}</p>
            <label class="phase-complete-label">
              <input type="checkbox" data-complete-phase="${phase.id}" ${completionState[phase.id] ? "checked" : ""}>
              Mark this phase complete
            </label>
          </header>
          ${phase.summary.length ? `<div class="summary-grid">${phase.summary.map(makeOverviewCard).join("")}</div>` : ""}
          <div class="phase-content">
            ${phase.html}
          </div>
          <p class="search-empty-note">No matching topics were found in this phase for the current search.</p>
        </section>
      `
    )
    .join("");
};

const renderOverview = () => {
  heroLede.textContent = masteryData.heroLede;
  overviewStrip.innerHTML = masteryData.highlights.map(makeOverviewCard).join("");
};

const updateProgress = () => {
  const completedCount = masteryData.phases.filter((phase) => completionState[phase.id]).length;
  const percent = Math.round((completedCount / masteryData.phases.length) * 100);
  progressFill.style.width = `${percent}%`;
  progressFill.parentElement.setAttribute("aria-valuenow", String(percent));
  progressLabel.textContent = `${percent}% complete`;
};

const persistProgress = () => {
  localStorage.setItem(storageKey, JSON.stringify(completionState));
  renderPhaseNav();
  updateProgress();
};

const filterSearch = (query) => {
  const searchableItems = [...document.querySelectorAll(".searchable")];
  const phaseMatches = new Map();

  searchableItems.forEach((item) => {
    const haystack = `${item.dataset.search || ""} ${item.textContent || ""}`.toLowerCase();
    const matches = !query || haystack.includes(query);
    item.classList.toggle("search-hidden", !matches);
    const phase = item.closest("[data-phase-section]");

    if (phase && matches) {
      phaseMatches.set(phase.id, (phaseMatches.get(phase.id) || 0) + 1);
    }
  });

  document.querySelectorAll("[data-phase-section]").forEach((phase) => {
    const hasMatch = !query || phaseMatches.has(phase.id);
    phase.classList.toggle("is-empty", !hasMatch);
  });
};

const initQuizDelegation = () => {
  document.addEventListener("click", (event) => {
    const option = event.target.closest(".quiz-option");
    if (!option) return;

    const quiz = option.closest(".quiz-block");
    if (!quiz || quiz.dataset.locked === "true") return;

    const feedback = quiz.querySelector(".quiz-feedback");
    const options = [...quiz.querySelectorAll(".quiz-option")];
    const answerCopy = option.dataset.feedback || "Check the explanation and trace the logic step by step.";

    options.forEach((node) => {
      node.disabled = true;
      if (node.dataset.correct === "true") {
        node.classList.add("is-correct");
      }
    });

    if (option.dataset.correct !== "true") {
      option.classList.add("is-wrong");
    }

    feedback.innerHTML = answerCopy;
    feedback.classList.add("is-visible");
    quiz.dataset.locked = "true";
  });
};

const initPhaseObserver = () => {
  const navLinks = [...document.querySelectorAll("[data-phase-link]")];
  const sections = [...document.querySelectorAll("[data-phase-section]")];

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const currentId = entry.target.id;

        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.dataset.phaseLink === currentId);
        });
      });
    },
    {
      rootMargin: "-20% 0px -65% 0px",
      threshold: 0.2,
    }
  );

  sections.forEach((section) => observer.observe(section));
};

const initPhaseCompletion = () => {
  document.addEventListener("change", (event) => {
    const checkbox = event.target.closest("[data-complete-phase]");
    if (!checkbox) return;

    completionState[checkbox.dataset.completePhase] = checkbox.checked;
    persistProgress();
  });
};

const initMobileNav = () => {
  if (!mobileToggle) return;

  mobileToggle.addEventListener("click", () => {
    const isOpen = document.body.classList.toggle("nav-open");
    mobileToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (event) => {
    const clickedLink = event.target.closest("[data-phase-link]");
    if (!clickedLink) return;

    document.body.classList.remove("nav-open");
    mobileToggle.setAttribute("aria-expanded", "false");
  });
};

const initSearch = () => {
  topicSearch?.addEventListener("input", (event) => {
    filterSearch(event.target.value.trim().toLowerCase());
  });
};

const init = () => {
  renderOverview();
  renderPhases();
  renderPhaseNav();
  updateProgress();
  initPhaseCompletion();
  initPhaseObserver();
  initQuizDelegation();
  initMobileNav();
  initSearch();
};

init();
