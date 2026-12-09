/**
 * RoboFiesta — Navbar & Hero Interactions
 */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  initStickyNavbar();
  initSmoothNavigation();
  initHeroCountdown();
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
