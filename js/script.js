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
