/**
 * RoboFiesta Section 2: Event Data, Search/Filter & Keyboard-Accessible Modal
 */
(function () {
  "use strict";

  // Single authoritative frontend event list (mirrored in app.py ALLOWED_EVENTS)
  const EVENTS_DATA = [
    {
      id: "event-1",
      name: "[EVENT 1: LINE FOLLOWER — NAME TBD]",
      category: "Autonomous",
      isTeam: true,
      minTeamSize: 2,
      maxTeamSize: 4,
      teamSizeLabel: "[TEAM SIZE: 2–4 MEMBERS (TBD)]",
      description:
        "Autonomous optical-sensor bot sprint across intersections, sharp bends, and line breaks.",
      rules:
        "[RULES TO BE CONFIRMED — Track width, bot dimensions, and microcontroller limits will be published in the official rulebook.]",
      prize: "[PRIZE TO BE CONFIRMED]",
      contact: "[COORDINATOR NAME & CONTACT TBD]",
    },
    {
      id: "event-2",
      name: "[EVENT 2: ROBO WARS — NAME TBD]",
      category: "Combat",
      isTeam: true,
      minTeamSize: 2,
      maxTeamSize: 5,
      teamSizeLabel: "[TEAM SIZE: 2–5 MEMBERS (TBD)]",
      description:
        "Head-to-head armored bot combat inside an enclosed safety arena.",
      rules:
        "[RULES TO BE CONFIRMED — Weight class, active weapon rules, voltage cap, and safety inspection guidelines pending.]",
      prize: "[PRIZE TO BE CONFIRMED]",
      contact: "[COORDINATOR NAME & CONTACT TBD]",
    },
    {
      id: "event-3",
      name: "[EVENT 3: MAZE SOLVER — NAME TBD]",
      category: "Autonomous",
      isTeam: true,
      minTeamSize: 2,
      maxTeamSize: 3,
      teamSizeLabel: "[TEAM SIZE: 2–3 MEMBERS (TBD)]",
      description:
        "Autonomous micromouse/rover challenge to map and solve an unknown grid maze in minimum time.",
      rules:
        "[RULES TO BE CONFIRMED — Cell dimensions, dry-run attempts, and reset penalties to be confirmed by coordinators.]",
      prize: "[PRIZE TO BE CONFIRMED]",
      contact: "[COORDINATOR NAME & CONTACT TBD]",
    },
    {
      id: "event-4",
      name: "[EVENT 4: CAD & BOT DESIGN — NAME TBD]",
      category: "Design",
      isTeam: false,
      minTeamSize: 1,
      maxTeamSize: 1,
      teamSizeLabel: "[TEAM SIZE: INDIVIDUAL / SOLO (TBD)]",
      description:
        "Timed 3D mechanical modeling challenge for a functional robotic mechanism.",
      rules:
        "[RULES TO BE CONFIRMED — Allowed CAD software, problem statement format, and submission deliverables pending.]",
      prize: "[PRIZE TO BE CONFIRMED]",
      contact: "[COORDINATOR NAME & CONTACT TBD]",
    },
    {
      id: "event-5",
      name: "[EVENT 5: DRONE / RC TRACK — NAME TBD]",
      category: "RC & Aerial",
      isTeam: true,
      minTeamSize: 2,
      maxTeamSize: 4,
      teamSizeLabel: "[TEAM SIZE: 2–4 MEMBERS (TBD)]",
      description:
        "High-speed manual obstacle course testing pilot precision and drivetrain control.",
      rules:
        "[RULES TO BE CONFIRMED — Frame limits, battery ratings, and gate penalty criteria to be confirmed.]",
      prize: "[PRIZE TO BE CONFIRMED]",
      contact: "[COORDINATOR NAME & CONTACT TBD]",
    },
    {
      id: "event-6",
      name: "[EVENT 6: EMBEDDED SPRINT — NAME TBD]",
      category: "Coding",
      isTeam: false,
      minTeamSize: 1,
      maxTeamSize: 1,
      teamSizeLabel: "[TEAM SIZE: INDIVIDUAL / SOLO (TBD)]",
      description:
        "Hands-on firmware debugging and microcontroller interfacing challenge.",
      rules:
        "[RULES TO BE CONFIRMED — Supported boards, IDE restrictions, and scoring rubric to be confirmed.]",
      prize: "[PRIZE TO BE CONFIRMED]",
      contact: "[COORDINATOR NAME & CONTACT TBD]",
    },
  ];

  window.ROBOFIESTA_EVENTS = EVENTS_DATA;

  let activeCategory = "All";
  let searchQuery = "";
  let activeModalEventId = null;
  let lastFocusedElement = null;

  function initEventsSection() {
    const grid = document.getElementById("events-grid");
    const searchInput = document.getElementById("event-search");
    const filterContainer = document.getElementById("event-category-filters");
    const resetBtn = document.getElementById("reset-events-filter");

    if (!grid) return;

    function getFilteredEvents() {
      const q = searchQuery.trim().toLowerCase();
      return EVENTS_DATA.filter((ev) => {
        const matchesCat = activeCategory === "All" || ev.category === activeCategory;
        const matchesText =
          !q ||
          ev.name.toLowerCase().includes(q) ||
          ev.category.toLowerCase().includes(q) ||
          ev.description.toLowerCase().includes(q);
        return matchesCat && matchesText;
      });
    }

    function render() {
      const list = getFilteredEvents();
      const status = document.getElementById("events-status");
      const emptyBox = document.getElementById("events-empty");

      if (status) {
        status.textContent = `Showing ${list.length} of ${EVENTS_DATA.length} events`;
      }

      grid.replaceChildren();
      if (list.length === 0) {
        if (emptyBox) emptyBox.hidden = false;
        return;
      }
      if (emptyBox) emptyBox.hidden = true;

      list.forEach((ev) => {
        grid.appendChild(buildEventCard(ev));
      });
    }

    function buildEventCard(ev) {
      const card = document.createElement("article");
      card.className = "event-card";

      const topBlock = document.createElement("div");

      const topRow = document.createElement("div");
      topRow.className = "event-card-top";

      const catBadge = document.createElement("span");
      catBadge.className = "badge badge-category";
      catBadge.textContent = ev.category;

      const typeTag = document.createElement("span");
      typeTag.className = "event-type-tag";
      typeTag.textContent = ev.isTeam ? "Team Event" : "Solo Event";

      topRow.append(catBadge, typeTag);

      const title = document.createElement("h3");
      title.className = "event-card-title";
      title.textContent = ev.name;

      const desc = document.createElement("p");
      desc.className = "event-card-desc";
      desc.textContent = ev.description;

      const meta = document.createElement("div");
      meta.className = "event-card-meta";

      const teamLine = document.createElement("span");
      const teamLabel = document.createElement("strong");
      teamLabel.textContent = "Team: ";
      teamLine.append(teamLabel, document.createTextNode(ev.teamSizeLabel));

      const prizeLine = document.createElement("span");
      const prizeLabel = document.createElement("strong");
      prizeLabel.textContent = "Prize: ";
      prizeLine.append(prizeLabel, document.createTextNode(ev.prize));

      meta.append(teamLine, prizeLine);
      topBlock.append(topRow, title, desc, meta);

      const actions = document.createElement("div");
      actions.className = "event-card-actions";

      const detailBtn = document.createElement("button");
      detailBtn.type = "button";
      detailBtn.className = "btn btn-secondary";
      detailBtn.textContent = "View Details";
      detailBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openModal(ev.id, detailBtn);
      });

      actions.appendChild(detailBtn);
      card.append(topBlock, actions);

      card.addEventListener("click", () => {
        openModal(ev.id, detailBtn);
      });

      return card;
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        searchQuery = searchInput.value;
        render();
      });
    }

    if (filterContainer) {
      filterContainer.addEventListener("click", (event) => {
        const btn = event.target.closest(".filter-btn");
        if (!btn) return;
        activeCategory = btn.dataset.category || "All";

        filterContainer.querySelectorAll(".filter-btn").forEach((b) => {
          const isCurrent = b === btn;
          b.classList.toggle("is-active", isCurrent);
          b.setAttribute("aria-pressed", String(isCurrent));
        });
        render();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        activeCategory = "All";
        searchQuery = "";
        if (searchInput) searchInput.value = "";
        if (filterContainer) {
          filterContainer.querySelectorAll(".filter-btn").forEach((b) => {
            const isAll = b.dataset.category === "All";
            b.classList.toggle("is-active", isAll);
            b.setAttribute("aria-pressed", String(isAll));
          });
        }
        render();
        if (searchInput) searchInput.focus();
      });
    }

    render();
  }

  /* Keyboard-Accessible Event Detail Modal */
  function openModal(eventId, triggerEl) {
    const modal = document.getElementById("event-modal");
    const ev = EVENTS_DATA.find((item) => item.id === eventId);
    if (!modal || !ev) return;

    activeModalEventId = ev.id;
    lastFocusedElement = triggerEl || document.activeElement;

    document.getElementById("modal-event-category").textContent = ev.category;
    document.getElementById("modal-event-title").textContent = ev.name;
    document.getElementById("modal-event-desc").textContent = ev.description;
    document.getElementById("modal-event-rules").textContent = ev.rules;
    document.getElementById("modal-event-team").textContent = ev.teamSizeLabel;
    document.getElementById("modal-event-prize").textContent = ev.prize;
    document.getElementById("modal-event-contact").textContent = ev.contact;

    modal.hidden = false;
    document.body.style.overflow = "hidden";

    const closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) {
      closeBtn.focus();
    }
  }

  function closeModal() {
    const modal = document.getElementById("event-modal");
    if (!modal || modal.hidden) return;

    modal.hidden = true;
    document.body.style.overflow = "";
    activeModalEventId = null;

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
    lastFocusedElement = null;
  }

  function initModalControls() {
    const modal = document.getElementById("event-modal");
    if (!modal) return;

    modal.querySelectorAll("[data-modal-close]").forEach((el) => {
      el.addEventListener("click", closeModal);
    });

    const closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }

    const regBtn = document.getElementById("modal-register-btn");
    if (regBtn) {
      regBtn.addEventListener("click", () => {
        const chosenId = activeModalEventId;
        closeModal();
        const select = document.getElementById("reg-event");
        if (select && chosenId) {
          select.value = chosenId;
          select.dispatchEvent(new Event("change", { bubbles: true }));
        }
        const registerSection = document.getElementById("register");
        if (registerSection) {
          registerSection.scrollIntoView();
        }
        const nameInput = document.getElementById("reg-name");
        if (nameInput) {
          nameInput.focus({ preventScroll: true });
        }
      });
    }

    // Focus trap + Escape close
    modal.addEventListener("keydown", (event) => {
      if (modal.hidden) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key === "Tab") {
        const focusable = Array.from(
          modal.querySelectorAll(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initEventsSection();
    initModalControls();
  });
})();
