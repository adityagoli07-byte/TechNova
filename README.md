# RoboFiesta — Robotics Festival & College Hackathon

Official frontend website for **RoboFiesta**, a college robotics festival and hackathon featuring a dark charcoal & vibrant orange futuristic design with Dark/Light mode support.

## Tech Stack

- **HTML5** (semantic sections, accessible landmarks, SEO metadata)
- **CSS3** (custom properties, glassmorphism, mobile-first breakpoints, Dark/Light themes)
- **Vanilla JavaScript** (`ES6+`, strict mode, `IntersectionObserver`, `localStorage`)
- **Bootstrap 5.3.3** (CDN)
- **Google Fonts** (`Orbitron` & `Inter`)
- **Font Awesome 6.5.2** (CDN)

## Project Structure

```text
RoboFiesta/
├── index.html          # Complete single-page website (Home, About, RVITM, Events, Schedule, Registration, Sponsors, Team, FAQ, Contact)
├── css/
│   └── style.css       # Design system, dark/light theme tokens, animations, responsive styles
├── js/
│   ├── config.js       # Central editable configuration for all RoboFiesta 2027 & RVITM fest details
│   └── script.js       # Theme toggle, live countdown, scroll animations, event filter/modal, schedule tabs, form validation
├── assets/
│   └── images/         # Media & image assets directory
└── README.md           # Project documentation
```

## Implemented Sections & Features

- **Navbar & Hero (`#home`):** Sticky glassmorphic navbar with theme toggle (`localStorage` persisted), mobile drawer, smooth scrolling with scroll-spy, robotics SVG schematic, and live countdown timer (`RF_COUNTDOWN_CONFIG`).
- **About & Statistics (`#about`):** Introduction, robotics arm schematic, 3 pillar cards (`INNOVATION`, `COMPETITION`, `COLLABORATION`), and 4 scroll-triggered statistic cards.
- **Events (`#events`):** 6 event cards with category filters, live name search, and dynamic Bootstrap 5 Event Details modal.
- **Schedule (`#schedule`):** Interactive Day 1 / Day 2 timeline switcher with clearly marked sample slots.
- **Registration (`#register`):** Accessible 10-field form with client-side validation, per-event team limits, anti-duplicate submission lock, and confirmation UI (ready for backend API integration).
- **Sponsors (`#sponsors`):** 5 sponsor & partner tiers with SVG logo placeholders and safe placeholder links.
- **FAQ (`#faq`):** Single-open Bootstrap 5 accordion with 8 questions and plus/minus icons.
- **Contact (`#contact`):** Organizer contact placeholders, map placeholder, social placeholder links, and validated inquiry form.

## Placeholders to Update Before Production

Replace bracketed placeholders in `index.html` and `js/script.js` (`RF_COUNTDOWN_CONFIG.targetDate`, `RF_EVENTS`, `RF_EVENT_TEAM_LIMITS`) once official college, date, venue, rulebook, sponsor, and contact details are confirmed.

## Running Locally

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.
