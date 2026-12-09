/**
 * RoboFiesta — Navbar & Hero Interactions
 */

"use strict";

/**
 * Fallback countdown configuration if `window.ROBOFIESTA_CONFIG` is absent.
 * All primary fest data should be edited in `js/config.js`.
 */
const RF_DEFAULT_COUNTDOWN = {
  timezone: "Asia/Kolkata",
  startDateTime: "2027-01-10T10:00:00+05:30",
  endDateTime: "2027-01-11T18:00:00+05:30",
  registrationDeadline: "2027-01-08T23:59:59+05:30",
  targetLabel: "10/01/2027 • 10:00 AM IST (Tentative)",
  liveMessage: "Registration/Fest is Live!",
  completedMessage: "Event Completed",
  registrationClosedMessage: "Registration Deadline Reached",
};

document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.classList.add("rf-js");
  applyCentralConfig();
  initThemeToggle();
  initStickyNavbar();
  initSmoothNavigation();
  initLiveIstClock();
  initHeroCountdown();
  initRegistrationCountdown();
  initScrollAnimations();
  initStatCounters();
  initEventsSection();
  initScheduleSection();
  initRegistrationForm();
  initSponsorLinks();
  initContactForm();
});

/**
 * Hydrates configurable text, statistics, RVITM links, organizing team,
 * and contact social links from `window.ROBOFIESTA_CONFIG` (js/config.js).
 */
function applyCentralConfig() {
  const cfg = window.ROBOFIESTA_CONFIG;
  if (!cfg) return;

  const resolvePath = (obj, path) =>
    path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);

  document.querySelectorAll("[data-config]").forEach((el) => {
    const val = resolvePath(cfg, el.dataset.config);
    if (typeof val === "string" && val.trim() !== "") {
      el.textContent = val;
    }
  });

  // Hydrate Statistics cards (6 cards)
  if (Array.isArray(cfg.statistics)) {
    cfg.statistics.forEach((stat) => {
      const card = document.querySelector(`[data-stat-id="${stat.id}"]`);
      if (!card) return;
      card.dataset.statTarget = stat.target !== null && stat.target !== undefined ? String(stat.target) : "";
      card.dataset.statSuffix = stat.suffix || "";
      const displayEl = card.querySelector("[data-stat-display]");
      if (displayEl && stat.placeholder) displayEl.textContent = stat.placeholder;
      const labelEl = card.querySelector(".rf-stat-label");
      if (labelEl && stat.label) labelEl.textContent = stat.label;
    });
  }

  // Hydrate RVITM & Maps links
  if (cfg.rvitm) {
    const webLink = document.getElementById("rfRvitmWebsiteLink");
    if (webLink && cfg.rvitm.officialWebsite) webLink.href = cfg.rvitm.officialWebsite;
    const mapsLink = document.getElementById("rfRvitmMapsLink");
    if (mapsLink && cfg.rvitm.mapsDirectionsUrl) mapsLink.href = cfg.rvitm.mapsDirectionsUrl;
  }

  if (cfg.contact) {
    const contactMaps = document.getElementById("rfContactMapsLink");
    if (contactMaps && cfg.contact.mapsDirectionsUrl) contactMaps.href = cfg.contact.mapsDirectionsUrl;

    if (cfg.contact.socials) {
      Object.entries(cfg.contact.socials).forEach(([key, url]) => {
        const socialLink = document.querySelector(`[data-social-key="${key}"]`);
        if (socialLink && typeof url === "string" && /^https?:\/\//i.test(url.trim())) {
          socialLink.href = url.trim();
          socialLink.removeAttribute("data-placeholder-link");
          socialLink.removeAttribute("aria-disabled");
        }
      });
    }
  }

  // Hydrate Organizing Team cards
  const teamGrid = document.getElementById("rfTeamGrid");
  if (teamGrid && Array.isArray(cfg.organizingTeam) && cfg.organizingTeam.length) {
    teamGrid.innerHTML = "";
    cfg.organizingTeam.forEach((member, idx) => {
      const col = document.createElement("div");
      col.className = "col-12 col-sm-6 col-lg-3";
      const card = document.createElement("article");
      card.className = "rf-team-card glass-surface rf-scroll-reveal h-100";
      card.dataset.revealDelay = String(idx * 80);

      const avatar = document.createElement("div");
      avatar.className = "rf-team-avatar";
      const icon = document.createElement("i");
      icon.className = member.icon || "fa-solid fa-user";
      icon.setAttribute("aria-hidden", "true");
      avatar.appendChild(icon);

      const role = document.createElement("span");
      role.className = "rf-sponsor-cat";
      role.textContent = member.role;

      const name = document.createElement("h3");
      name.className = "rf-team-name";
      name.textContent = member.name;

      const affil = document.createElement("p");
      affil.className = "rf-team-affil mb-2";
      affil.textContent = member.affiliation;

      const contact = document.createElement("span");
      contact.className = "rf-team-contact";
      contact.textContent = member.contact;

      card.append(avatar, role, name, affil, contact);
      col.appendChild(card);
      teamGrid.appendChild(col);
    });
  }
}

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
  const navLinks = document.querySelectorAll(
    '.rf-nav-link, .rf-btn-nav, .rf-cta-group a[href^="#"], #rfModalRegisterBtn, .rf-inline-scroll'
  );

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

  // Scroll-spy keeps active navbar link aligned with the visible section
  const topNavLinks = Array.from(document.querySelectorAll(".rf-nav-link"));
  const trackedSections = topNavLinks
    .map((link) => {
      const id = link.getAttribute("href");
      const section = id && id.startsWith("#") ? document.querySelector(id) : null;
      return section ? { link, section } : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && trackedSections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const match = trackedSections.find((item) => item.section === entry.target);
          if (!match) return;
          topNavLinks.forEach((item) => item.classList.remove("active"));
          match.link.classList.add("active");
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    trackedSections.forEach(({ section }) => spyObserver.observe(section));
  }
}

/**
 * Manages Dark/Light theme switching, icon updates, and localStorage persistence.
 * Dark mode is the default whenever no preference has been saved yet.
 */
function initThemeToggle() {
  const toggleBtn = document.getElementById("rfThemeToggle");
  const iconEl = document.getElementById("rfThemeIcon");
  const STORAGE_KEY = "rf-theme";

  const applyTheme = (theme) => {
    const isLight = theme === "light";
    if (isLight) {
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }

    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", String(isLight));
      toggleBtn.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
      );
    }

    if (iconEl) {
      iconEl.classList.toggle("fa-sun", !isLight);
      iconEl.classList.toggle("fa-moon", isLight);
    }
  };

  let savedTheme = "dark";
  try {
    if (localStorage.getItem(STORAGE_KEY) === "light") {
      savedTheme = "light";
    }
  } catch (e) {
    savedTheme = "dark";
  }

  applyTheme(savedTheme);

  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const currentIsLight = document.documentElement.getAttribute("data-theme") === "light";
    const nextTheme = currentIsLight ? "dark" : "light";
    applyTheme(nextTheme);
    try {
      localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch (e) {
      // Ignore storage errors in restricted browsing modes
    }
  });
}

/**
 * Live countdown timer using JavaScript Date and single-place config.
 * Handles zero cleanly by stopping the interval and displaying a status message.
 */
/**
 * Formats and updates the live Indian Standard Time (Asia/Kolkata) clock every second.
 */
function initLiveIstClock() {
  const heroClockEl = document.getElementById("rfLiveIstClock");
  const scheduleClockEl = document.getElementById("rfScheduleIstClock");
  if (!heroClockEl && !scheduleClockEl) return;

  const tz =
    (window.ROBOFIESTA_CONFIG &&
      window.ROBOFIESTA_CONFIG.countdown &&
      window.ROBOFIESTA_CONFIG.countdown.timezone) ||
    "Asia/Kolkata";

  const fullFormatter = new Intl.DateTimeFormat("en-IN", {
    timeZone: tz,
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  const timeFormatter = new Intl.DateTimeFormat("en-IN", {
    timeZone: tz,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  const updateClock = () => {
    const now = new Date();
    if (heroClockEl) heroClockEl.textContent = `${fullFormatter.format(now)} IST`;
    if (scheduleClockEl) scheduleClockEl.textContent = `IST ${timeFormatter.format(now)}`;
    window.setTimeout(updateClock, 1000 - now.getMilliseconds() + 20);
  };

  updateClock();
}

/**
 * Computes countdown breakdown clamped to zero (never negative).
 */
function computeRemainingParts(remainingMs) {
  const safeMs = Math.max(0, remainingMs);
  const totalSeconds = Math.floor(safeMs / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

/**
 * Live hero countdown timer in Asia/Kolkata timezone.
 * States:
 *  - Before startDateTime: counts down Days, Hours, Minutes, Seconds.
 *  - Between startDateTime & endDateTime: displays "Registration/Fest is Live!".
 *  - At/after endDateTime: displays "Event Completed" and stops timer.
 */
function initHeroCountdown() {
  const wrapEl = document.getElementById("rfCountdownWrap");
  const daysEl = document.getElementById("rfDays");
  const hoursEl = document.getElementById("rfHours");
  const minutesEl = document.getElementById("rfMinutes");
  const secondsEl = document.getElementById("rfSeconds");
  const targetLabelEl = document.getElementById("rfCountdownTargetLabel");
  const messageEl = document.getElementById("rfCountdownMessage");

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  const cfg = (window.ROBOFIESTA_CONFIG && window.ROBOFIESTA_CONFIG.countdown) || RF_DEFAULT_COUNTDOWN;
  const startMs = Date.parse(cfg.startDateTime || RF_DEFAULT_COUNTDOWN.startDateTime);
  const endMs = Date.parse(cfg.endDateTime || RF_DEFAULT_COUNTDOWN.endDateTime);

  if (targetLabelEl && cfg.targetLabel) {
    targetLabelEl.textContent = cfg.targetLabel;
  }

  const pad = (value) => String(Math.max(0, value)).padStart(2, "0");
  let timerId = null;

  const setZeroDisplay = () => {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
  };

  const renderTick = () => {
    const now = Date.now();

    if (Number.isFinite(endMs) && now >= endMs) {
      setZeroDisplay();
      if (wrapEl) wrapEl.classList.add("is-complete");
      if (messageEl) {
        messageEl.textContent = cfg.completedMessage || RF_DEFAULT_COUNTDOWN.completedMessage;
        messageEl.classList.remove("d-none");
      }
      if (timerId !== null) {
        window.clearTimeout(timerId);
        timerId = null;
      }
      return;
    }

    if (Number.isFinite(startMs) && now >= startMs) {
      setZeroDisplay();
      if (wrapEl) wrapEl.classList.add("is-complete");
      if (messageEl) {
        messageEl.textContent = cfg.liveMessage || RF_DEFAULT_COUNTDOWN.liveMessage;
        messageEl.classList.remove("d-none");
      }
      const remainingToEnd = Math.max(1000, endMs - now);
      timerId = window.setTimeout(renderTick, Math.min(remainingToEnd, 1000));
      return;
    }

    const remaining = Math.max(0, startMs - now);
    const { days, hours, minutes, seconds } = computeRemainingParts(remaining);

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);

    if (wrapEl) wrapEl.classList.remove("is-complete");
    if (messageEl) messageEl.classList.add("d-none");

    const msToNextSecond = (remaining % 1000) || 1000;
    timerId = window.setTimeout(renderTick, msToNextSecond + 20);
  };

  renderTick();
}

/**
 * Separate countdown timer for the Registration Deadline (Days & Hours remaining).
 * Never displays negative numbers and focuses the registration form on CTA click.
 */
function initRegistrationCountdown() {
  const daysEl = document.getElementById("rfRegDays");
  const hoursEl = document.getElementById("rfRegHours");
  const msgEl = document.getElementById("rfRegCountdownMsg");
  const focusBtn = document.getElementById("rfRegFocusBtn");

  if (focusBtn) {
    focusBtn.addEventListener("click", () => {
      const formEl = document.getElementById("rfRegisterForm");
      const nameInput = document.getElementById("rfFullName");
      if (formEl) {
        formEl.classList.remove("d-none");
        const headerOffset = document.getElementById("rfHeader")?.offsetHeight || 0;
        window.scrollTo({
          top: Math.max(0, formEl.getBoundingClientRect().top + window.scrollY - headerOffset - 16),
          behavior: "smooth",
        });
      }
      if (nameInput) nameInput.focus({ preventScroll: true });
    });
  }

  if (!daysEl || !hoursEl) return;

  const cfg = (window.ROBOFIESTA_CONFIG && window.ROBOFIESTA_CONFIG.countdown) || RF_DEFAULT_COUNTDOWN;
  const deadlineMs = Date.parse(cfg.registrationDeadline || RF_DEFAULT_COUNTDOWN.registrationDeadline);
  const pad = (value) => String(Math.max(0, value)).padStart(2, "0");

  const updateRegCountdown = () => {
    const now = Date.now();
    const remaining = Math.max(0, deadlineMs - now);

    if (remaining <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      if (msgEl) {
        msgEl.textContent = cfg.registrationClosedMessage || RF_DEFAULT_COUNTDOWN.registrationClosedMessage;
        msgEl.classList.remove("d-none");
      }
      return;
    }

    const { days, hours } = computeRemainingParts(remaining);
    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    if (msgEl) msgEl.classList.add("d-none");

    window.setTimeout(updateRegCountdown, 60000);
  };

  updateRegCountdown();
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
function getEventsCatalog() {
  if (window.ROBOFIESTA_CONFIG && window.ROBOFIESTA_CONFIG.events) {
    return window.ROBOFIESTA_CONFIG.events;
  }
  return {};
}

/**
 * Powers category filtering, live name search, empty-state reset,
 * and dynamic population of the Bootstrap 5 Event Details modal.
 */
function initEventsSection() {
  const grid = document.getElementById("rfEventsGrid");
  if (!grid) return;

  const eventsCatalog = getEventsCatalog();
  const eventCols = Array.from(grid.querySelectorAll(".rf-event-col"));
  const filterButtons = Array.from(document.querySelectorAll(".rf-filter-btn"));
  const searchInput = document.getElementById("rfEventSearch");
  const clearSearchBtn = document.getElementById("rfEventSearchClear");
  const countEl = document.getElementById("rfEventsCount");
  const emptyEl = document.getElementById("rfEventsEmpty");
  const resetBtn = document.getElementById("rfResetEventsBtn");

  // Sync event card descriptions and inline specs (team size, prize, coordinator, rules preview)
  eventCols.forEach((col) => {
    const detailsBtn = col.querySelector("[data-event-details]");
    const descEl = col.querySelector(".rf-event-desc");
    const specsEl = col.querySelector("[data-event-specs]");
    if (!detailsBtn) return;

    const cfgEvent = eventsCatalog[detailsBtn.dataset.eventDetails];
    if (!cfgEvent) return;

    if (descEl && cfgEvent.shortDescription) {
      descEl.textContent = cfgEvent.shortDescription;
    }

    if (specsEl) {
      specsEl.innerHTML = "";
      const rows = [
        { icon: "fa-solid fa-users", label: "Team Size", value: cfgEvent.teamSize },
        { icon: "fa-solid fa-trophy", label: "Prize", value: cfgEvent.prizeMoney },
        { icon: "fa-solid fa-phone", label: "Coordinator", value: cfgEvent.coordinator },
        {
          icon: "fa-solid fa-shield-halved",
          label: "Rules",
          value: Array.isArray(cfgEvent.rules) && cfgEvent.rules.length
            ? `${cfgEvent.rules[0]} (+${cfgEvent.rules.length - 1} more in Details)`
            : "[RULES PLACEHOLDER]",
        },
      ];

      rows.forEach((row) => {
        const item = document.createElement("div");
        item.className = "rf-event-spec-row";
        const icon = document.createElement("i");
        icon.className = `${row.icon} rf-accent-text`;
        icon.setAttribute("aria-hidden", "true");
        const textWrap = document.createElement("span");
        const strongLabel = document.createElement("strong");
        strongLabel.textContent = `${row.label}: `;
        const valText = document.createTextNode(row.value || "[PLACEHOLDER]");
        textWrap.append(strongLabel, valText);
        item.append(icon, textWrap);
        specsEl.appendChild(item);
      });
    }
  });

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
  const modalFee = document.getElementById("rfModalFee");
  const modalPrize = document.getElementById("rfModalPrize");
  const modalContact = document.getElementById("rfModalContact");
  const modalRules = document.getElementById("rfModalRules");
  const modalRegisterBtn = document.getElementById("rfModalRegisterBtn");

  if (!modalEl || typeof window.bootstrap === "undefined") return;

  const modalInstance = window.bootstrap.Modal.getOrCreateInstance(modalEl);

  document.querySelectorAll("[data-event-details]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const eventKey = btn.dataset.eventDetails;
      const eventData = eventsCatalog[eventKey];
      if (!eventData) return;

      if (modalTitle) modalTitle.textContent = eventData.name;
      if (modalCategory) modalCategory.textContent = eventData.categoryLabel || eventData.category;
      if (modalDesc) modalDesc.textContent = eventData.description;
      if (modalTeamSize) modalTeamSize.textContent = eventData.teamSize;
      if (modalFee) modalFee.textContent = eventData.registrationFee || "[REGISTRATION FEE PLACEHOLDER]";
      if (modalPrize) modalPrize.textContent = eventData.prizeMoney || "[PRIZE MONEY PLACEHOLDER]";
      if (modalContact) modalContact.textContent = eventData.coordinator || "[COORDINATOR PLACEHOLDER]";

      if (modalRules) {
        modalRules.innerHTML = "";
        (eventData.rules || []).forEach((rule) => {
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
 * Determines live status ("Upcoming", "Ongoing", "Completed") for a schedule slot.
 */
function getScheduleSlotStatus(startIso, endIso, nowMs) {
  const startMs = Date.parse(startIso);
  const endMs = Date.parse(endIso);
  if (!Number.isFinite(startMs) || !Number.isFinite(endMs)) {
    return { label: "Upcoming", className: "rf-status-upcoming", isCurrent: false };
  }
  if (nowMs >= endMs) {
    return { label: "Completed", className: "rf-status-completed", isCurrent: false };
  }
  if (nowMs >= startMs) {
    return { label: "Ongoing", className: "rf-status-live", isCurrent: true };
  }
  return { label: "Upcoming", className: "rf-status-upcoming", isCurrent: false };
}

/**
 * Renders Day 1 & Day 2 timelines from `ROBOFIESTA_CONFIG.schedule` with
 * starting/ending times, venue, live status badges, and accessible tab switching.
 */
function initScheduleSection() {
  const tabButtons = Array.from(document.querySelectorAll("[data-schedule-tab]"));
  const day1Panel = document.getElementById("rfScheduleDay1");
  const day2Panel = document.getElementById("rfScheduleDay2");
  const day1Timeline = document.getElementById("rfTimelineDay1");
  const day2Timeline = document.getElementById("rfTimelineDay2");

  if (!tabButtons.length || !day1Panel || !day2Panel) return;

  const scheduleDays =
    window.ROBOFIESTA_CONFIG &&
    window.ROBOFIESTA_CONFIG.schedule &&
    window.ROBOFIESTA_CONFIG.schedule.days;

  const renderTimeline = (container, slots) => {
    if (!container || !Array.isArray(slots)) return;
    const nowMs = Date.now();
    container.innerHTML = "";

    slots.forEach((slot) => {
      const status = getScheduleSlotStatus(slot.startIso, slot.endIso, nowMs);

      const article = document.createElement("article");
      article.className = `rf-timeline-item${status.isCurrent ? " is-current" : ""}`;

      const node = document.createElement("div");
      node.className = "rf-timeline-node";
      node.setAttribute("aria-hidden", "true");
      const nodeIcon = document.createElement("i");
      nodeIcon.className = slot.icon || "fa-solid fa-clock";
      node.appendChild(nodeIcon);

      const card = document.createElement("div");
      card.className = "rf-timeline-card glass-surface";

      const meta = document.createElement("div");
      meta.className = "rf-timeline-meta";

      const timeBadge = document.createElement("span");
      timeBadge.className = "rf-time-badge";
      const clockIcon = document.createElement("i");
      clockIcon.className = "fa-regular fa-clock me-1";
      clockIcon.setAttribute("aria-hidden", "true");
      timeBadge.append(clockIcon, document.createTextNode(`${slot.startTime} – ${slot.endTime}`));

      const badgeGroup = document.createElement("div");
      badgeGroup.className = "d-flex flex-wrap align-items-center gap-2";

      const statusPill = document.createElement("span");
      statusPill.className = `rf-status-pill ${status.className}`;
      if (status.isCurrent) {
        const dot = document.createElement("span");
        dot.className = "rf-pulse-dot";
        dot.setAttribute("aria-hidden", "true");
        statusPill.appendChild(dot);
      }
      statusPill.appendChild(document.createTextNode(status.label));

      const catPill = document.createElement("span");
      catPill.className = `rf-cat-pill${slot.category === "Break" ? " rf-cat-muted" : ""}`;
      catPill.textContent = slot.category;

      badgeGroup.append(statusPill, catPill);
      meta.append(timeBadge, badgeGroup);

      const title = document.createElement("h3");
      title.className = "rf-timeline-title";
      title.textContent = slot.name;

      const venue = document.createElement("div");
      venue.className = "rf-timeline-venue";
      const pinIcon = document.createElement("i");
      pinIcon.className = "fa-solid fa-location-dot rf-accent-text";
      pinIcon.setAttribute("aria-hidden", "true");
      venue.append(pinIcon, document.createTextNode(slot.venue));

      const desc = document.createElement("p");
      desc.className = "rf-timeline-desc mb-0";
      desc.textContent = slot.description;

      card.append(meta, title, venue, desc);
      article.append(node, card);
      container.appendChild(article);
    });
  };

  const renderAllDays = () => {
    if (!scheduleDays) return;
    if (scheduleDays.day1) renderTimeline(day1Timeline, scheduleDays.day1.slots);
    if (scheduleDays.day2) renderTimeline(day2Timeline, scheduleDays.day2.slots);
  };

  renderAllDays();
  window.setInterval(renderAllDays, 30000);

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

/**
 * Placeholder team size limits per event for frontend validation.
 * Replace limits once official event rulebooks are finalized.
 */
function getEventTeamLimits() {
  const eventsCfg = window.ROBOFIESTA_CONFIG && window.ROBOFIESTA_CONFIG.events;
  if (!eventsCfg) return {};
  return Object.fromEntries(
    Object.entries(eventsCfg).map(([key, ev]) => [
      key,
      { label: ev.name, min: ev.minTeamSize || 1, max: ev.maxTeamSize || 10 },
    ])
  );
}

/**
 * Updates validation classes, ARIA error state, and error message text for a field.
 */
function setFormFieldState(input, errorElId, errorMsg) {
  const errorEl = document.getElementById(errorElId);
  if (!input) return true;

  if (errorMsg) {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
    input.setAttribute("aria-invalid", "true");
    if (errorEl) errorEl.textContent = errorMsg;
    return false;
  }

  input.classList.remove("is-invalid");
  input.classList.add("is-valid");
  input.setAttribute("aria-invalid", "false");
  if (errorEl) errorEl.textContent = "";
  return true;
}

/**
 * Toggles button disabled state and spinner visibility during form submission.
 */
function setFormSubmittingState(submitBtn, submitting) {
  if (!submitBtn) return;
  submitBtn.disabled = submitting;
  const submitLabel = submitBtn.querySelector(".rf-submit-label");
  const submitSpinner = submitBtn.querySelector(".rf-submit-spinner");
  if (submitLabel) submitLabel.classList.toggle("d-none", submitting);
  if (submitSpinner) submitSpinner.classList.toggle("d-none", !submitting);
}

/**
 * Clears validation styling, ARIA invalid flags, and error text across validators.
 */
function resetFormValidation(alertEl, validators) {
  if (alertEl) alertEl.classList.add("d-none");
  validators.forEach(({ el, errId }) => {
    if (!el) return;
    el.classList.remove("is-invalid", "is-valid");
    el.removeAttribute("aria-invalid");
    const errEl = document.getElementById(errId);
    if (errEl) errEl.textContent = "";
  });
}

/**
 * Pre-selects the matching event in the registration dropdown when clicking
 * "Register Now" inside an Event Details modal, and powers full validation
 * and confirmation state on the registration form.
 */
function initRegistrationForm() {
  const form = document.getElementById("rfRegisterForm");
  if (!form) return;

  const fullNameEl = document.getElementById("rfFullName");
  const emailEl = document.getElementById("rfEmail");
  const phoneEl = document.getElementById("rfPhone");
  const collegeEl = document.getElementById("rfCollege");
  const deptEl = document.getElementById("rfDepartment");
  const yearEl = document.getElementById("rfYear");
  const teamNameEl = document.getElementById("rfTeamName");
  const eventSelectEl = document.getElementById("rfEventSelect");
  const teamSizeEl = document.getElementById("rfTeamSize");
  const teamLimitHintEl = document.getElementById("rfTeamLimitHint");

  const formAlertEl = document.getElementById("rfFormAlert");
  const formAlertTextEl = document.getElementById("rfFormAlertText");
  const submitBtn = document.getElementById("rfRegisterSubmit");

  const successPanel = document.getElementById("rfRegisterSuccess");
  const successSummaryEl = document.getElementById("rfSuccessSummary");
  const registerAnotherBtn = document.getElementById("rfRegisterAnotherBtn");

  // Allow Event Details modal "Register Now" CTA to pre-select that event
  const eventTeamLimits = getEventTeamLimits();
  const modalRegisterBtn = document.getElementById("rfModalRegisterBtn");
  const modalTitleEl = document.getElementById("rfModalTitle");
  if (modalRegisterBtn && modalTitleEl && eventSelectEl) {
    modalRegisterBtn.addEventListener("click", () => {
      const currentTitle = modalTitleEl.textContent.trim();
      const matchedEntry = Object.entries(eventTeamLimits).find(
        ([, cfg]) => cfg.label === currentTitle
      );
      if (matchedEntry) {
        eventSelectEl.value = matchedEntry[0];
        updateTeamSizeConstraint();
      }
    });
  }

  let isSubmitting = false;
  let hasAttemptedSubmit = false;

  const updateTeamSizeConstraint = () => {
    if (!eventSelectEl || !teamSizeEl || !teamLimitHintEl) return;
    const selectedKey = eventSelectEl.value;
    const limit = eventTeamLimits[selectedKey];

    if (!limit) {
      teamSizeEl.min = "1";
      teamSizeEl.max = "10";
      teamLimitHintEl.textContent =
        "Select an event to view its allowed team size limit (placeholder range).";
      return;
    }

    teamSizeEl.min = String(limit.min);
    teamSizeEl.max = String(limit.max);
    teamLimitHintEl.textContent = `Allowed team size for ${limit.label}: ${limit.min}–${limit.max} members (placeholder limit).`;
  };

  const validateTeamSize = () => {
    const rawValue = teamSizeEl ? teamSizeEl.value.trim() : "";
    if (!rawValue) {
      return setFormFieldState(teamSizeEl, "rfTeamSizeError", "Please enter the number of team members.");
    }

    const numericValue = Number(rawValue);
    if (!Number.isInteger(numericValue) || numericValue < 1) {
      return setFormFieldState(teamSizeEl, "rfTeamSizeError", "Team size must be a whole number of at least 1.");
    }

    const selectedKey = eventSelectEl ? eventSelectEl.value : "";
    const limit = eventTeamLimits[selectedKey];
    if (limit && (numericValue < limit.min || numericValue > limit.max)) {
      return setFormFieldState(
        teamSizeEl,
        "rfTeamSizeError",
        `${limit.label} allows between ${limit.min} and ${limit.max} team members.`
      );
    }

    return setFormFieldState(teamSizeEl, "rfTeamSizeError", "");
  };

  const validators = [
    {
      el: fullNameEl,
      errId: "rfFullNameError",
      validate: () => {
        const val = fullNameEl.value.trim();
        if (!val) return setFormFieldState(fullNameEl, "rfFullNameError", "Full name is required.");
        if (val.length < 2) return setFormFieldState(fullNameEl, "rfFullNameError", "Please enter at least 2 characters.");
        return setFormFieldState(fullNameEl, "rfFullNameError", "");
      },
    },
    {
      el: emailEl,
      errId: "rfEmailError",
      validate: () => {
        const val = emailEl.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!val) return setFormFieldState(emailEl, "rfEmailError", "Email address is required.");
        if (!emailRegex.test(val)) {
          return setFormFieldState(emailEl, "rfEmailError", "Please enter a valid email address (e.g. name@college.edu).");
        }
        return setFormFieldState(emailEl, "rfEmailError", "");
      },
    },
    {
      el: phoneEl,
      errId: "rfPhoneError",
      validate: () => {
        const val = phoneEl.value.trim();
        const digitsOnly = val.replace(/[\s\-()+]/g, "");
        if (!val) return setFormFieldState(phoneEl, "rfPhoneError", "Phone number is required.");
        if (!/^\d{10,15}$/.test(digitsOnly)) {
          return setFormFieldState(phoneEl, "rfPhoneError", "Enter a valid phone number (10 to 15 digits).");
        }
        return setFormFieldState(phoneEl, "rfPhoneError", "");
      },
    },
    {
      el: collegeEl,
      errId: "rfCollegeError",
      validate: () => {
        const val = collegeEl.value.trim();
        if (!val) return setFormFieldState(collegeEl, "rfCollegeError", "College name is required.");
        return setFormFieldState(collegeEl, "rfCollegeError", "");
      },
    },
    {
      el: deptEl,
      errId: "rfDepartmentError",
      validate: () => {
        const val = deptEl.value.trim();
        if (!val) return setFormFieldState(deptEl, "rfDepartmentError", "Department / branch is required.");
        return setFormFieldState(deptEl, "rfDepartmentError", "");
      },
    },
    {
      el: yearEl,
      errId: "rfYearError",
      validate: () => {
        if (!yearEl.value) return setFormFieldState(yearEl, "rfYearError", "Please select your year of study.");
        return setFormFieldState(yearEl, "rfYearError", "");
      },
    },
    {
      el: teamNameEl,
      errId: "rfTeamNameError",
      validate: () => {
        const val = teamNameEl.value.trim();
        if (!val) return setFormFieldState(teamNameEl, "rfTeamNameError", "Team name is required.");
        return setFormFieldState(teamNameEl, "rfTeamNameError", "");
      },
    },
    {
      el: eventSelectEl,
      errId: "rfEventSelectError",
      validate: () => {
        if (!eventSelectEl.value) {
          return setFormFieldState(eventSelectEl, "rfEventSelectError", "Please select an event.");
        }
        return setFormFieldState(eventSelectEl, "rfEventSelectError", "");
      },
    },
    {
      el: teamSizeEl,
      errId: "rfTeamSizeError",
      validate: validateTeamSize,
    },
  ];

  // Live validation feedback after first submit attempt (and instant event-limit hint updates)
  validators.forEach(({ el, validate }) => {
    if (!el) return;
    const eventType = el.tagName === "SELECT" ? "change" : "input";
    el.addEventListener(eventType, () => {
      if (el === eventSelectEl) {
        updateTeamSizeConstraint();
        if (hasAttemptedSubmit || (teamSizeEl && teamSizeEl.value.trim() !== "")) {
          validateTeamSize();
        }
      }
      if (hasAttemptedSubmit) validate();
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    hasAttemptedSubmit = true;
    let firstInvalidEl = null;
    let invalidCount = 0;

    validators.forEach(({ el, validate }) => {
      const ok = validate();
      if (!ok) {
        invalidCount += 1;
        if (!firstInvalidEl) firstInvalidEl = el;
      }
    });

    if (invalidCount > 0) {
      if (formAlertEl && formAlertTextEl) {
        formAlertTextEl.textContent = `Please fix ${invalidCount} ${
          invalidCount === 1 ? "field" : "fields"
        } highlighted below before submitting.`;
        formAlertEl.classList.remove("d-none");
      }
      if (firstInvalidEl) firstInvalidEl.focus();
      return;
    }

    if (formAlertEl) formAlertEl.classList.add("d-none");

    const participantName = fullNameEl ? fullNameEl.value.trim() : "Participant";
    const selectedEventKey = eventSelectEl ? eventSelectEl.value : "";
    const selectedEventLabel =
      (eventTeamLimits[selectedEventKey] && eventTeamLimits[selectedEventKey].label) ||
      "RoboFiesta 2027";

    isSubmitting = true;
    setFormSubmittingState(submitBtn, true);

    // Simulated async handoff (swap with fetch('/api/register', ...) when backend is ready)
    window.setTimeout(() => {
      isSubmitting = false;
      setFormSubmittingState(submitBtn, false);
      form.reset();
      hasAttemptedSubmit = false;
      resetFormValidation(formAlertEl, validators);
      updateTeamSizeConstraint();
      form.classList.add("d-none");

      if (successSummaryEl) {
        successSummaryEl.innerHTML = "";
        const textBefore = document.createTextNode("Thank you, ");
        const nameStrong = document.createElement("strong");
        nameStrong.textContent = participantName;
        const textMid = document.createTextNode("! Your registration for ");
        const eventStrong = document.createElement("strong");
        eventStrong.className = "rf-accent-text";
        eventStrong.textContent = selectedEventLabel;
        const textAfter = document.createTextNode(" has been validated and confirmed.");
        successSummaryEl.append(textBefore, nameStrong, textMid, eventStrong, textAfter);
      }

      if (successPanel) {
        successPanel.classList.remove("d-none");
        successPanel.focus();
      }
    }, 450);
  });

  if (registerAnotherBtn) {
    registerAnotherBtn.addEventListener("click", () => {
      if (successPanel) successPanel.classList.add("d-none");
      form.classList.remove("d-none");
      if (fullNameEl) fullNameEl.focus();
    });
  }
}

/**
 * Ensures placeholder links do not jump the page, while real external
 * URLs (starting with http/https) open safely in a new tab.
 */
function initSponsorLinks() {
  const links = document.querySelectorAll("[data-sponsor-link], [data-placeholder-link]");
  links.forEach((link) => {
    const href = (link.getAttribute("href") || "").trim();
    if (/^https?:\/\//i.test(href)) {
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
      return;
    }

    link.setAttribute("aria-disabled", "true");
    link.addEventListener("click", (event) => {
      event.preventDefault();
    });
  });
}

/**
 * Validates the Contact inquiry form and presents a confirmation state
 * without falsely claiming backend email delivery.
 */
function initContactForm() {
  const form = document.getElementById("rfContactForm");
  if (!form) return;

  const nameEl = document.getElementById("rfContactName");
  const emailEl = document.getElementById("rfContactEmail");
  const subjectEl = document.getElementById("rfContactSubject");
  const messageEl = document.getElementById("rfContactMessage");

  const alertEl = document.getElementById("rfContactAlert");
  const alertTextEl = document.getElementById("rfContactAlertText");
  const submitBtn = document.getElementById("rfContactSubmit");

  const successPanel = document.getElementById("rfContactSuccess");
  const successSummaryEl = document.getElementById("rfContactSuccessSummary");
  const anotherBtn = document.getElementById("rfContactAnotherBtn");

  let isSubmitting = false;
  let hasAttempted = false;

  const validators = [
    {
      el: nameEl,
      errId: "rfContactNameError",
      validate: () => {
        const val = nameEl.value.trim();
        if (!val) return setFormFieldState(nameEl, "rfContactNameError", "Please enter your name.");
        if (val.length < 2) return setFormFieldState(nameEl, "rfContactNameError", "Name must be at least 2 characters.");
        return setFormFieldState(nameEl, "rfContactNameError", "");
      },
    },
    {
      el: emailEl,
      errId: "rfContactEmailError",
      validate: () => {
        const val = emailEl.value.trim();
        if (!val) return setFormFieldState(emailEl, "rfContactEmailError", "Please enter your email address.");
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) {
          return setFormFieldState(emailEl, "rfContactEmailError", "Please enter a valid email address.");
        }
        return setFormFieldState(emailEl, "rfContactEmailError", "");
      },
    },
    {
      el: subjectEl,
      errId: "rfContactSubjectError",
      validate: () => {
        const val = subjectEl.value.trim();
        if (!val) return setFormFieldState(subjectEl, "rfContactSubjectError", "Please enter a subject.");
        return setFormFieldState(subjectEl, "rfContactSubjectError", "");
      },
    },
    {
      el: messageEl,
      errId: "rfContactMessageError",
      validate: () => {
        const val = messageEl.value.trim();
        if (!val) return setFormFieldState(messageEl, "rfContactMessageError", "Please enter your message.");
        if (val.length < 10) {
          return setFormFieldState(messageEl, "rfContactMessageError", "Message should be at least 10 characters.");
        }
        return setFormFieldState(messageEl, "rfContactMessageError", "");
      },
    },
  ];

  validators.forEach(({ el, validate }) => {
    if (!el) return;
    el.addEventListener("input", () => {
      if (hasAttempted) validate();
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    hasAttempted = true;
    let firstInvalid = null;
    let invalidCount = 0;

    validators.forEach(({ el, validate }) => {
      if (!validate()) {
        invalidCount += 1;
        if (!firstInvalid) firstInvalid = el;
      }
    });

    if (invalidCount > 0) {
      if (alertEl && alertTextEl) {
        alertTextEl.textContent = `Please fix ${invalidCount} ${
          invalidCount === 1 ? "field" : "fields"
        } highlighted below before sending.`;
        alertEl.classList.remove("d-none");
      }
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    if (alertEl) alertEl.classList.add("d-none");

    const senderName = nameEl ? nameEl.value.trim() : "Participant";
    const subjectText = subjectEl ? subjectEl.value.trim() : "General Inquiry";

    isSubmitting = true;
    setFormSubmittingState(submitBtn, true);

    window.setTimeout(() => {
      isSubmitting = false;
      setFormSubmittingState(submitBtn, false);
      form.reset();
      hasAttempted = false;
      resetFormValidation(alertEl, validators);
      form.classList.add("d-none");

      if (successSummaryEl) {
        successSummaryEl.innerHTML = "";
        const t1 = document.createTextNode("Thank you, ");
        const strongName = document.createElement("strong");
        strongName.textContent = senderName;
        const t2 = document.createTextNode('. Your message regarding "');
        const strongSub = document.createElement("strong");
        strongSub.className = "rf-accent-text";
        strongSub.textContent = subjectText;
        const t3 = document.createTextNode('" passed frontend validation.');
        successSummaryEl.append(t1, strongName, t2, strongSub, t3);
      }

      if (successPanel) {
        successPanel.classList.remove("d-none");
        successPanel.focus();
      }
    }, 450);
  });

  if (anotherBtn) {
    anotherBtn.addEventListener("click", () => {
      if (successPanel) successPanel.classList.add("d-none");
      form.classList.remove("d-none");
      if (nameEl) nameEl.focus();
    });
  }
}
