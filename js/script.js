/**
 * RoboFiesta — Navbar & Hero Interactions
 */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.classList.add("rf-js");
  initStickyNavbar();
  initSmoothNavigation();
  initHeroCountdown();
  initScrollAnimations();
  initStatCounters();
  initEventsSection();
  initScheduleSection();
});

/**
 * Toggles the frosted glass background on scroll.
 */
function initStickyNavbar() {
  const header = document.getElementById("rfHeader");
  if (!header) return;

  const updateScrollState = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  updateScrollState();
  window.addEventListener("scroll", updateScrollState, { passive: true });
}

/**
 * Handles smooth scrolling with fixed-header offset and closes
 * the mobile Bootstrap collapse menu after selecting a link.
 */
function initSmoothNavigation() {
  const header = document.getElementById("rfHeader");
  const navCollapse = document.getElementById("rfNavCollapse");
  const navLinks = document.querySelectorAll('.rf-nav-link, .rf-btn-nav, .rf-cta-group a[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || !targetId.startsWith("#")) return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        event.preventDefault();
        const headerOffset = header ? header.offsetHeight : 0;
        const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - headerOffset;

        window.scrollTo({
          top: Math.max(0, targetTop),
          behavior: "smooth",
        });
      }

      // Update active state for top-level nav links
      if (link.classList.contains("rf-nav-link")) {
        document.querySelectorAll(".rf-nav-link").forEach((item) => item.classList.remove("active"));
        link.classList.add("active");
      }

      // Collapse mobile drawer if open
      if (navCollapse && navCollapse.classList.contains("show") && typeof window.bootstrap !== "undefined") {
        const collapseInstance = window.bootstrap.Collapse.getOrCreateInstance(navCollapse);
        collapseInstance.hide();
      }
    });
  });
}

/**
 * Live countdown timer using a clearly marked placeholder target.
 * Replace `OFFICIAL_EVENT_TIMESTAMP` once the official fest date is confirmed.
 */
function initHeroCountdown() {
  const daysEl = document.getElementById("rfDays");
  const hoursEl = document.getElementById("rfHours");
  const minutesEl = document.getElementById("rfMinutes");
  const secondsEl = document.getElementById("rfSeconds");

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  // Placeholder target: 30 days from page load until an official ISO date is set.
  const OFFICIAL_EVENT_TIMESTAMP = null; // e.g., "2026-03-15T09:00:00"
  const targetMs = OFFICIAL_EVENT_TIMESTAMP
    ? new Date(OFFICIAL_EVENT_TIMESTAMP).getTime()
    : Date.now() + 30 * 24 * 60 * 60 * 1000;

  const pad = (value) => String(Math.max(0, value)).padStart(2, "0");

  const renderTick = () => {
    const remaining = Math.max(0, targetMs - Date.now());
    const totalSeconds = Math.floor(remaining / 1000);

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);
  };

  renderTick();
  window.setInterval(renderTick, 1000);
}

/**
 * Reveals scroll-triggered elements smoothly when they enter the viewport.
 */
function initScrollAnimations() {
  const revealItems = document.querySelectorAll(".rf-scroll-reveal");
  if (!revealItems.length) return;

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = Number(entry.target.dataset.revealDelay || 0);
        window.setTimeout(() => {
          entry.target.classList.add("is-visible");
        }, delay);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -40px 0px" }
  );

  revealItems.forEach((el) => observer.observe(el));
}

/**
 * Animates statistic cards when they enter the viewport.
 * Preserves placeholder labels until numeric `data-stat-target` values are provided.
 */
function initStatCounters() {
  const statCards = document.querySelectorAll(".rf-stat-card");
  if (!statCards.length) return;

  const animateCard = (card) => {
    const delay = Number(card.dataset.revealDelay || 0);
    const rawTarget = (card.dataset.statTarget || "").trim();
    const suffix = card.dataset.statSuffix || "";
    const displayEl = card.querySelector("[data-stat-display]");
    const numericTarget = rawTarget !== "" ? Number(rawTarget) : NaN;

    window.setTimeout(() => {
      card.classList.add("is-counted");

      if (!displayEl || !Number.isFinite(numericTarget) || numericTarget < 0) {
        return;
      }

      const durationMs = 1200;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.round(eased * numericTarget);
        displayEl.textContent = `${currentValue.toLocaleString()}${suffix}`;

        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };

      window.requestAnimationFrame(step);
    }, delay);
  };

  if (!("IntersectionObserver" in window)) {
    statCards.forEach(animateCard);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCard(entry.target);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.25 }
  );

  statCards.forEach((card) => observer.observe(card));
}

/**
 * Placeholder event dataset powering the Event Details modal.
 * Replace placeholder strings with official event rules, prizes, and contacts.
 */
const RF_EVENTS = {
  "robo-wars": {
    name: "Robo Wars",
    category: "Robotics",
    description:
      "[EVENT DESCRIPTION PLACEHOLDER] — Custom-built combat robots go head-to-head inside a secured arena. Design for durability, traction, and mechanical dominance.",
    teamSize: "[TEAM SIZE PLACEHOLDER]",
    prize: "[PRIZE INFORMATION PLACEHOLDER]",
    contact: "[COORDINATOR CONTACT PLACEHOLDER]",
    rules: [
      "[WEIGHT & DIMENSION LIMITS PLACEHOLDER]",
      "[ALLOWED WEAPONRY & SAFETY INSPECTION PLACEHOLDER]",
      "[MATCH DURATION & KNOCKOUT SCORING PLACEHOLDER]",
      "[BATTERY & VOLTAGE RESTRICTIONS PLACEHOLDER]",
    ],
  },
  "line-follower": {
    name: "Line Follower Challenge",
    category: "Robotics",
    description:
      "[EVENT DESCRIPTION PLACEHOLDER] — Autonomous robots race along a winding track with sharp turns and intersections using sensor calibration and control algorithms.",
    teamSize: "[TEAM SIZE PLACEHOLDER]",
    prize: "[PRIZE INFORMATION PLACEHOLDER]",
    contact: "[COORDINATOR CONTACT PLACEHOLDER]",
    rules: [
      "[BOT DIMENSION & SENSOR PLACEMENT PLACEHOLDER]",
      "[AUTONOMOUS OPERATION & NO REMOTE CONTROL RULE PLACEHOLDER]",
      "[TRACK TIME TRIALS & PENALTY SCORING PLACEHOLDER]",
      "[CALIBRATION & RETRY LIMIT PLACEHOLDER]",
    ],
  },
  "robo-soccer": {
    name: "Robo Soccer",
    category: "Robotics",
    description:
      "[EVENT DESCRIPTION PLACEHOLDER] — Fast-paced robotic soccer tournament testing maneuvering speed, ball control, and tactical teamwork on the pitch.",
    teamSize: "[TEAM SIZE PLACEHOLDER]",
    prize: "[PRIZE INFORMATION PLACEHOLDER]",
    contact: "[COORDINATOR CONTACT PLACEHOLDER]",
    rules: [
      "[BOT SIZE, WEIGHT & KICKER MECHANISM PLACEHOLDER]",
      "[MATCH HALVES & GOAL SCORING RULES PLACEHOLDER]",
      "[WIRED / WIRELESS CONTROL GUIDELINES PLACEHOLDER]",
      "[FOULS, RESTARTS & TIE-BREAKER PLACEHOLDER]",
    ],
  },
  "coding-challenge": {
    name: "Coding Challenge",
    category: "Coding",
    description:
      "[EVENT DESCRIPTION PLACEHOLDER] — Competitive programming contest focused on algorithms, data structures, and rapid problem-solving.",
    teamSize: "[TEAM SIZE PLACEHOLDER]",
    prize: "[PRIZE INFORMATION PLACEHOLDER]",
    contact: "[COORDINATOR CONTACT PLACEHOLDER]",
    rules: [
      "[SUPPORTED PROGRAMMING LANGUAGES PLACEHOLDER]",
      "[ROUND DURATION & PROBLEM FORMAT PLACEHOLDER]",
      "[PLAGIARISM & CODE INTEGRITY GUIDELINES PLACEHOLDER]",
      "[SCORING & TIME-PENALTY TIEBREAKER PLACEHOLDER]",
    ],
  },
  "innovation-expo": {
    name: "Innovation Expo",
    category: "Innovation",
    description:
      "[EVENT DESCRIPTION PLACEHOLDER] — Exhibition platform for teams to demonstrate working hardware prototypes, robotics solutions, and smart engineering projects.",
    teamSize: "[TEAM SIZE PLACEHOLDER]",
    prize: "[PRIZE INFORMATION PLACEHOLDER]",
    contact: "[COORDINATOR CONTACT PLACEHOLDER]",
    rules: [
      "[PROTOTYPE READINESS & DEMO SETUP PLACEHOLDER]",
      "[PITCH DURATION & Q&A FORMAT PLACEHOLDER]",
      "[JUDGING CRITERIA: INNOVATION, FEASIBILITY, IMPACT PLACEHOLDER]",
      "[POWER & TABLE SPACE ALLOCATION PLACEHOLDER]",
    ],
  },
  "tech-quiz": {
    name: "Tech Quiz",
    category: "Quiz",
    description:
      "[EVENT DESCRIPTION PLACEHOLDER] — Multi-round quiz covering robotics, AI, electronics, computing breakthroughs, and engineering trivia.",
    teamSize: "[TEAM SIZE PLACEHOLDER]",
    prize: "[PRIZE INFORMATION PLACEHOLDER]",
    contact: "[COORDINATOR CONTACT PLACEHOLDER]",
    rules: [
      "[PRELIMINARY & FINALS ROUND STRUCTURE PLACEHOLDER]",
      "[BUZZER & NEGATIVE MARKING RULES PLACEHOLDER]",
      "[NO EXTERNAL ELECTRONIC DEVICES POLICY PLACEHOLDER]",
      "[QUIZMASTER FINAL DECISION CLAUSE PLACEHOLDER]",
    ],
  },
};

/**
 * Powers category filtering, live name search, empty-state reset,
 * and dynamic population of the Bootstrap 5 Event Details modal.
 */
function initEventsSection() {
  const grid = document.getElementById("rfEventsGrid");
  if (!grid) return;

  const eventCols = Array.from(grid.querySelectorAll(".rf-event-col"));
  const filterButtons = Array.from(document.querySelectorAll(".rf-filter-btn"));
  const searchInput = document.getElementById("rfEventSearch");
  const clearSearchBtn = document.getElementById("rfEventSearchClear");
  const countEl = document.getElementById("rfEventsCount");
  const emptyEl = document.getElementById("rfEventsEmpty");
  const resetBtn = document.getElementById("rfResetEventsBtn");

  let activeCategory = "all";
  let searchQuery = "";

  const applyFilters = () => {
    let visibleCount = 0;

    eventCols.forEach((col) => {
      const category = col.dataset.category || "";
      const name = (col.dataset.eventName || "").toLowerCase();
      const matchesCategory = activeCategory === "all" || category === activeCategory;
      const matchesSearch = !searchQuery || name.includes(searchQuery);
      const isMatch = matchesCategory && matchesSearch;

      col.classList.toggle("d-none", !isMatch);
      if (isMatch) {
        visibleCount += 1;
        const card = col.querySelector(".rf-scroll-reveal");
        if (card) card.classList.add("is-visible");
      }
    });

    if (countEl) {
      countEl.textContent = `Showing ${visibleCount} of ${eventCols.length} events`;
    }
    if (emptyEl) {
      emptyEl.classList.toggle("d-none", visibleCount > 0);
    }
    if (clearSearchBtn) {
      clearSearchBtn.classList.toggle("d-none", searchQuery.length === 0);
    }
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.filter || "all";
      filterButtons.forEach((item) => {
        const isSelected = item === btn;
        item.classList.toggle("active", isSelected);
        item.setAttribute("aria-pressed", String(isSelected));
      });
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      searchQuery = event.target.value.trim().toLowerCase();
      applyFilters();
    });
  }

  const resetAll = () => {
    activeCategory = "all";
    searchQuery = "";
    if (searchInput) searchInput.value = "";
    filterButtons.forEach((btn) => {
      const isAll = btn.dataset.filter === "all";
      btn.classList.toggle("active", isAll);
      btn.setAttribute("aria-pressed", String(isAll));
    });
    applyFilters();
  };

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      searchQuery = "";
      if (searchInput) {
        searchInput.value = "";
        searchInput.focus();
      }
      applyFilters();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", resetAll);
  }

  // Event Details Modal wiring
  const modalEl = document.getElementById("rfEventModal");
  const modalTitle = document.getElementById("rfModalTitle");
  const modalCategory = document.getElementById("rfModalCategory");
  const modalDesc = document.getElementById("rfModalDesc");
  const modalTeamSize = document.getElementById("rfModalTeamSize");
  const modalPrize = document.getElementById("rfModalPrize");
  const modalContact = document.getElementById("rfModalContact");
  const modalRules = document.getElementById("rfModalRules");
  const modalRegisterBtn = document.getElementById("rfModalRegisterBtn");

  if (!modalEl || typeof window.bootstrap === "undefined") return;

  const modalInstance = window.bootstrap.Modal.getOrCreateInstance(modalEl);

  document.querySelectorAll("[data-event-details]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const eventKey = btn.dataset.eventDetails;
      const eventData = RF_EVENTS[eventKey];
      if (!eventData) return;

      if (modalTitle) modalTitle.textContent = eventData.name;
      if (modalCategory) modalCategory.textContent = eventData.category;
      if (modalDesc) modalDesc.textContent = eventData.description;
      if (modalTeamSize) modalTeamSize.textContent = eventData.teamSize;
      if (modalPrize) modalPrize.textContent = eventData.prize;
      if (modalContact) modalContact.textContent = eventData.contact;

      if (modalRules) {
        modalRules.innerHTML = "";
        eventData.rules.forEach((rule) => {
          const li = document.createElement("li");
          li.textContent = rule;
          modalRules.appendChild(li);
        });
      }

      modalInstance.show();
    });
  });

  if (modalRegisterBtn) {
    modalRegisterBtn.addEventListener("click", () => {
      modalInstance.hide();
    });
  }
}

/**
 * Handles Day 1 / Day 2 schedule tab switching with accessible ARIA states.
 */
function initScheduleSection() {
  const tabButtons = Array.from(document.querySelectorAll("[data-schedule-tab]"));
  const day1Panel = document.getElementById("rfScheduleDay1");
  const day2Panel = document.getElementById("rfScheduleDay2");

  if (!tabButtons.length || !day1Panel || !day2Panel) return;

  const panels = {
    day1: day1Panel,
    day2: day2Panel,
  };

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetKey = btn.dataset.scheduleTab;
      if (!targetKey || !panels[targetKey]) return;

      tabButtons.forEach((tab) => {
        const isActive = tab === btn;
        tab.classList.toggle("active", isActive);
        tab.setAttribute("aria-selected", String(isActive));
      });

      Object.entries(panels).forEach(([key, panel]) => {
        const show = key === targetKey;
        panel.classList.toggle("d-none", !show);
        panel.classList.toggle("is-active", show);
      });
    });
  });
}
