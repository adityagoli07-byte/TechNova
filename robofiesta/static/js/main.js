/**
 * RoboFiesta Core Navigation, Opening-Day Countdown, Schedule Tabs & FAQ Accordion
 */
(function () {
  "use strict";

  function readFestConfig() {
    const el = document.getElementById("fest-config");
    if (!el) return {};
    try {
      return JSON.parse(el.textContent || "{}");
    } catch (_err) {
      return {};
    }
  }

  /* 1. Responsive Mobile Navigation */
  function initNavigation() {
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("primary-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      nav.classList.toggle("is-open", open);
    }

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (!nav.classList.contains("is-open")) return;
      const header = document.getElementById("site-header");
      if (header && !header.contains(event.target)) {
        setOpen(false);
      }
    });
  }

  /* 2. Opening-Day Countdown (with [DATE TO BE CONFIRMED] fallback) */
  function initCountdown(config) {
    const container = document.getElementById("countdown-display");
    if (!container) return;

    const rawDate = config.event_date;
    if (!rawDate) {
      renderCountdownPlaceholder(container, "[DATE TO BE CONFIRMED]");
      return;
    }

    const targetMs = Date.parse(rawDate);
    if (Number.isNaN(targetMs)) {
      renderCountdownPlaceholder(container, "[DATE TO BE CONFIRMED]");
      return;
    }

    function update() {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        renderCountdownPlaceholder(container, "RoboFiesta Arena is Live!");
        return false;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      container.replaceChildren(
        createUnit(days, "Days"),
        createUnit(hours, "Hours"),
        createUnit(mins, "Mins"),
        createUnit(secs, "Secs")
      );
      return true;
    }

    if (update()) {
      const timerId = window.setInterval(() => {
        if (!update()) {
          window.clearInterval(timerId);
        }
      }, 1000);
    }
  }

  function renderCountdownPlaceholder(container, text) {
    const span = document.createElement("span");
    span.className = "countdown-tbd";
    span.textContent = text;
    container.replaceChildren(span);
  }

  function createUnit(value, label) {
    const box = document.createElement("div");
    box.className = "countdown-unit";

    const num = document.createElement("span");
    num.className = "countdown-num";
    num.textContent = String(value).padStart(2, "0");

    const name = document.createElement("span");
    name.className = "countdown-name";
    name.textContent = label;

    box.append(num, name);
    return box;
  }

  /* 3. Schedule Day Tabs */
  function initScheduleTabs() {
    const tabList = document.querySelector(".schedule-tabs");
    if (!tabList) return;
    const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));

    function activateTab(targetTab) {
      tabs.forEach((tab) => {
        const selected = tab === targetTab;
        tab.setAttribute("aria-selected", String(selected));
        tab.classList.toggle("is-active", selected);
        tab.tabIndex = selected ? 0 : -1;

        const panelId = tab.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        if (panel) {
          panel.hidden = !selected;
        }
      });
    }

    tabs.forEach((tab, index) => {
      tab.tabIndex = tab.getAttribute("aria-selected") === "true" ? 0 : -1;

      tab.addEventListener("click", () => activateTab(tab));

      tab.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowRight") {
          nextIndex = (index + 1) % tabs.length;
        } else if (event.key === "ArrowLeft") {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        }
        if (nextIndex !== null) {
          event.preventDefault();
          activateTab(tabs[nextIndex]);
          tabs[nextIndex].focus();
        }
      });
    });
  }

  /* 4. Accessible FAQ Accordion */
  function initFaqAccordion() {
    const triggers = document.querySelectorAll(".faq-trigger");
    triggers.forEach((btn) => {
      btn.addEventListener("click", () => {
        const expanded = btn.getAttribute("aria-expanded") === "true";
        const panelId = btn.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        btn.setAttribute("aria-expanded", String(!expanded));
        if (panel) {
          panel.hidden = expanded;
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const config = readFestConfig();
    initNavigation();
    initCountdown(config);
    initScheduleTabs();
    initFaqAccordion();
  });
})();
