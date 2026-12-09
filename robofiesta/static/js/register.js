/**
 * RoboFiesta Section 4: Registration Form Validation, Dynamic Team Fields & API Submit
 */
(function () {
  "use strict";

  const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  const PHONE_PATTERN = /^\d{10}$/;

  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("register-form");
    const eventSelect = document.getElementById("reg-event");
    const teamSection = document.getElementById("team-section");
    const teamHint = document.getElementById("team-size-hint");
    const teamList = document.getElementById("team-members-list");
    const addMemberBtn = document.getElementById("add-member-btn");
    const submitBtn = document.getElementById("register-submit");
    const feedbackBox = document.getElementById("form-feedback");

    if (!form || !eventSelect) return;

    const events = Array.isArray(window.ROBOFIESTA_EVENTS)
      ? window.ROBOFIESTA_EVENTS
      : [];

    // Populate event dropdown from EVENTS_DATA
    events.forEach((ev) => {
      const opt = document.createElement("option");
      opt.value = ev.id;
      opt.textContent = ev.name;
      eventSelect.appendChild(opt);
    });

    function getSelectedEvent() {
      return events.find((ev) => ev.id === eventSelect.value) || null;
    }

    function clearFieldError(fieldName) {
      const errEl = document.getElementById(`err-${fieldName}`);
      if (errEl) errEl.textContent = "";

      const inputIdMap = {
        name: "reg-name",
        email: "reg-email",
        phone: "reg-phone",
        college: "reg-college",
        year: "reg-year",
        event: "reg-event",
        team_name: "reg-team-name",
      };
      const inputEl = document.getElementById(inputIdMap[fieldName] || "");
      if (inputEl) {
        inputEl.removeAttribute("aria-invalid");
      }
    }

    function setFieldError(fieldName, message) {
      const errEl = document.getElementById(`err-${fieldName}`);
      if (errEl) errEl.textContent = message;

      const inputIdMap = {
        name: "reg-name",
        email: "reg-email",
        phone: "reg-phone",
        college: "reg-college",
        year: "reg-year",
        event: "reg-event",
        team_name: "reg-team-name",
      };
      const inputEl = document.getElementById(inputIdMap[fieldName] || "");
      if (inputEl) {
        inputEl.setAttribute("aria-invalid", "true");
      }
    }

    function clearAllErrors() {
      [
        "name",
        "email",
        "phone",
        "college",
        "year",
        "event",
        "team_name",
        "team_members",
      ].forEach(clearFieldError);
      if (feedbackBox) {
        feedbackBox.hidden = true;
        feedbackBox.textContent = "";
        feedbackBox.className = "form-feedback";
      }
    }

    function showFeedback(message, type) {
      if (!feedbackBox) return;
      feedbackBox.textContent = message;
      feedbackBox.className = `form-feedback is-${type}`;
      feedbackBox.hidden = false;
    }

    function updateAddButtonState(ev) {
      if (!addMemberBtn || !teamList || !ev) return;
      const currentCount = teamList.querySelectorAll(".member-row").length;
      const maxExtra = Math.max(0, ev.maxTeamSize - 1);
      addMemberBtn.disabled = currentCount >= maxExtra;
    }

    function renumberMemberRows(ev) {
      if (!teamList || !ev) return;
      const rows = Array.from(teamList.querySelectorAll(".member-row"));
      const minExtra = Math.max(0, ev.minTeamSize - 1);

      rows.forEach((row, index) => {
        const memberNum = index + 2;
        const badge = row.querySelector(".member-badge");
        if (badge) badge.textContent = `Member ${memberNum}`;

        const nameLabel = row.querySelector(".member-name-label");
        const nameInput = row.querySelector(".member-name-input");
        const emailLabel = row.querySelector(".member-email-label");
        const emailInput = row.querySelector(".member-email-input");
        const removeBtn = row.querySelector(".remove-member-btn");

        if (nameLabel && nameInput) {
          const nid = `member-name-${memberNum}`;
          nameLabel.setAttribute("for", nid);
          nameLabel.textContent = `Member ${memberNum} Full Name *`;
          nameInput.id = nid;
        }
        if (emailLabel && emailInput) {
          const eid = `member-email-${memberNum}`;
          emailLabel.setAttribute("for", eid);
          emailLabel.textContent = `Member ${memberNum} Email (optional)`;
          emailInput.id = eid;
        }
        if (removeBtn) {
          removeBtn.hidden = rows.length <= minExtra;
        }
      });

      updateAddButtonState(ev);
    }

    function createMemberRow(ev) {
      const row = document.createElement("div");
      row.className = "member-row";

      const header = document.createElement("div");
      header.className = "member-row-header";

      const badge = document.createElement("span");
      badge.className = "member-badge";
      badge.textContent = "Member";

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "remove-member-btn";
      removeBtn.textContent = "Remove";
      removeBtn.addEventListener("click", () => {
        row.remove();
        renumberMemberRows(ev);
        clearFieldError("team_members");
      });

      header.append(badge, removeBtn);

      const fields = document.createElement("div");
      fields.className = "member-fields";

      const nameWrap = document.createElement("div");
      nameWrap.className = "form-field";
      const nameLabel = document.createElement("label");
      nameLabel.className = "member-name-label";
      const nameInput = document.createElement("input");
      nameInput.type = "text";
      nameInput.className = "input-control member-name-input";
      nameInput.maxLength = 100;
      nameInput.required = true;
      nameWrap.append(nameLabel, nameInput);

      const emailWrap = document.createElement("div");
      emailWrap.className = "form-field";
      const emailLabel = document.createElement("label");
      emailLabel.className = "member-email-label";
      const emailInput = document.createElement("input");
      emailInput.type = "email";
      emailInput.className = "input-control member-email-input";
      emailInput.maxLength = 150;
      emailWrap.append(emailLabel, emailInput);

      fields.append(nameWrap, emailWrap);
      row.append(header, fields);
      return row;
    }

    function syncTeamSection() {
      const ev = getSelectedEvent();
      clearFieldError("team_name");
      clearFieldError("team_members");

      if (!ev || !ev.isTeam) {
        if (teamSection) teamSection.hidden = true;
        if (teamList) teamList.replaceChildren();
        return;
      }

      if (teamSection) teamSection.hidden = false;
      const minExtra = Math.max(0, ev.minTeamSize - 1);
      const maxExtra = Math.max(0, ev.maxTeamSize - 1);

      if (teamHint) {
        teamHint.textContent = `Team size: ${ev.minTeamSize}–${ev.maxTeamSize} members (you are Member 1 / Team Lead). Add ${minExtra} to ${maxExtra} teammate(s).`;
      }

      if (teamList) {
        teamList.replaceChildren();
        for (let i = 0; i < minExtra; i += 1) {
          teamList.appendChild(createMemberRow(ev));
        }
        renumberMemberRows(ev);
      }
    }

    eventSelect.addEventListener("change", syncTeamSection);

    if (addMemberBtn) {
      addMemberBtn.addEventListener("click", () => {
        const ev = getSelectedEvent();
        if (!ev || !ev.isTeam || !teamList) return;
        const maxExtra = Math.max(0, ev.maxTeamSize - 1);
        if (teamList.querySelectorAll(".member-row").length >= maxExtra) return;
        teamList.appendChild(createMemberRow(ev));
        renumberMemberRows(ev);
      });
    }

    function collectAndValidate() {
      clearAllErrors();
      const errors = {};

      const name = (document.getElementById("reg-name").value || "").trim();
      const email = (document.getElementById("reg-email").value || "").trim();
      const rawPhone = (document.getElementById("reg-phone").value || "").trim();
      const phone = rawPhone.replace(/[\s\-()]+/g, "");
      const college = (document.getElementById("reg-college").value || "").trim();
      const year = document.getElementById("reg-year").value || "";
      const eventId = eventSelect.value || "";
      const ev = getSelectedEvent();

      if (name.length < 2 || name.length > 100) {
        errors.name = "Full name must be between 2 and 100 characters.";
      }
      if (!email || !EMAIL_PATTERN.test(email)) {
        errors.email = "Enter a valid email address.";
      }
      if (!PHONE_PATTERN.test(phone)) {
        errors.phone = "Enter a valid 10-digit phone number.";
      }
      if (college.length < 2 || college.length > 150) {
        errors.college = "College name must be between 2 and 150 characters.";
      }
      if (!year) {
        errors.year = "Select your academic year.";
      }
      if (!ev) {
        errors.event = "Select an event to register for.";
      }

      let teamName = "";
      const teamMembers = [];

      if (ev && ev.isTeam) {
        teamName = (document.getElementById("reg-team-name").value || "").trim();
        if (teamName.length < 2 || teamName.length > 80) {
          errors.team_name = "Team name must be between 2 and 80 characters.";
        }

        const rows = Array.from(teamList ? teamList.querySelectorAll(".member-row") : []);
        const minExtra = Math.max(0, ev.minTeamSize - 1);
        if (rows.length < minExtra) {
          errors.team_members = `Add at least ${minExtra} teammate(s) for this event.`;
        } else {
          for (let i = 0; i < rows.length; i += 1) {
            const mName = (rows[i].querySelector(".member-name-input").value || "").trim();
            const mEmail = (rows[i].querySelector(".member-email-input").value || "").trim();
            if (mName.length < 2 || mName.length > 100) {
              errors.team_members = `Member ${i + 2} name must be between 2 and 100 characters.`;
              break;
            }
            if (mEmail && !EMAIL_PATTERN.test(mEmail)) {
              errors.team_members = `Member ${i + 2} email must be a valid email address.`;
              break;
            }
            teamMembers.push({ name: mName, email: mEmail });
          }
        }
      }

      return {
        errors,
        payload: {
          name,
          email,
          phone,
          college,
          year,
          event: eventId,
          team_name: teamName,
          team_members: teamMembers,
        },
      };
    }

    function applyErrors(errors) {
      let firstInvalidField = null;
      Object.entries(errors).forEach(([field, msg]) => {
        if (field === "general") {
          showFeedback(msg, "error");
        } else {
          setFieldError(field, msg);
          if (!firstInvalidField) firstInvalidField = field;
        }
      });

      if (!feedbackBox || feedbackBox.hidden) {
        showFeedback("Please fix the highlighted fields and try again.", "error");
      }

      if (firstInvalidField) {
        const focusMap = {
          name: "reg-name",
          email: "reg-email",
          phone: "reg-phone",
          college: "reg-college",
          year: "reg-year",
          event: "reg-event",
          team_name: "reg-team-name",
        };
        const target = document.getElementById(focusMap[firstInvalidField] || "");
        if (target) target.focus();
      }
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const { errors, payload } = collectAndValidate();
      if (Object.keys(errors).length > 0) {
        applyErrors(errors);
        return;
      }

      submitBtn.disabled = true;
      const originalBtnText = submitBtn.textContent;
      submitBtn.textContent = "Submitting...";

      try {
        const response = await fetch("/api/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        let data = null;
        try {
          data = await response.json();
        } catch (_parseErr) {
          data = null;
        }

        if (response.ok && data && data.ok) {
          form.reset();
          syncTeamSection();
          showFeedback(data.message || "Registration confirmed!", "success");
          feedbackBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
        } else {
          const serverErrors =
            data && data.errors
              ? data.errors
              : { general: "Registration could not be completed. Please try again." };
          applyErrors(serverErrors);
        }
      } catch (_networkErr) {
        showFeedback("Network error while submitting registration. Please try again.", "error");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    });
  });
})();
