# RoboFiesta — Official College Robotics Fest Website

Fast, mobile-first single-page web application for **RoboFiesta** built with HTML, CSS, vanilla JavaScript, Python Flask, and SQLite.

## Project Structure

```text
robofiesta/
├── app.py                      # Flask routes, registration API, Basic-Auth admin export
├── registrations.db            # SQLite database (auto-created on first run)
├── templates/index.html        # Single page containing all 7 fest sections
├── static/
│   ├── css/
│   │   ├── style.css           # Design tokens (CSS variables) & shared layout
│   │   ├── events.css          # Event cards, search/filter & modal styles
│   │   ├── register.css        # Registration form & dynamic team panel
│   │   └── lower.css           # Sponsors, FAQ accordion, contact & footer
│   ├── js/
│   │   ├── main.js             # Navigation, countdown, schedule tabs, FAQ accordion
│   │   ├── events.js           # Event catalog, search/filter & accessible modal
│   │   └── register.js         # Client validation & POST /api/register handler
│   └── images/                 # Original SVG artwork
├── requirements.txt
└── README.md
```

## Setup & Run (Fresh Machine)

1. Navigate into the `robofiesta` folder:
   ```bash
   cd robofiesta
   ```
2. (Optional, recommended) Create and activate a virtual environment:
   ```bash
   python -m venv .venv
   # Windows PowerShell:
   .venv\Scripts\Activate.ps1
   # macOS / Linux:
   source .venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the server:
   ```bash
   python app.py
   ```
5. Open `http://127.0.0.1:5000` in your browser. `registrations.db` is created automatically on first run.

## Organizer Access & Exporting Registrations

The `/admin` console and `/admin/registrations.csv` CSV export are protected by HTTP Basic Auth using the `ORGANIZER_PASSWORD` environment variable. **If `ORGANIZER_PASSWORD` is not set, both admin routes are disabled (return HTTP 404).**

### Set `ORGANIZER_PASSWORD` before running

- **Windows PowerShell:**
  ```powershell
  $env:ORGANIZER_PASSWORD = "your-strong-password"
  python app.py
  ```
- **Windows Command Prompt (`cmd`):**
  ```cmd
  set ORGANIZER_PASSWORD=your-strong-password
  python app.py
  ```
- **macOS / Linux:**
  ```bash
  export ORGANIZER_PASSWORD="your-strong-password"
  python app.py
  ```

### Export Registrations

- **Browser:** Visit `http://127.0.0.1:5000/admin` or `http://127.0.0.1:5000/admin/registrations.csv`, enter any username (e.g., `organizer`) and your `ORGANIZER_PASSWORD`.
- **curl:**
  ```bash
  curl -u organizer:your-strong-password http://127.0.0.1:5000/admin/registrations.csv -o registrations.csv
  ```

## Updating Fest Date, Venue & Contacts

Edit the single `FEST_CONFIG` dictionary at the top of `app.py`:

```python
FEST_CONFIG = {
    "name": "RoboFiesta",
    "tagline": "Autonomous Minds. Precision Steel. Campus Arena.",
    "event_date": "2026-04-18T09:00:00+05:30",  # Leave as None for "[DATE TO BE CONFIRMED]"
    "event_date_display": "April 18–19, 2026",
    "venue": "Main Engineering Block, Robotics Arena",
    "official_email": "robofiesta@example.edu",
    "official_phone": "+91 00000 00000",
    "campus_address": "Engineering Campus, Building A",
}
```

- When `event_date` is `None`, the Hero section and countdown automatically display `[DATE TO BE CONFIRMED]`.
- When `event_date` is set to a valid ISO-8601 timestamp, the live opening-day countdown activates automatically.

## Checklist of TBD Placeholders for Organizers to Confirm

Before publishing the site, organizers must confirm and replace all of the following placeholders:

1. **Fest Date & Countdown (`app.py` -> `FEST_CONFIG`)**
   - `event_date` (currently `None` -> `[DATE TO BE CONFIRMED]`)
   - `event_date_display` (`[DATE TO BE CONFIRMED]`)
2. **Venue & Contact Details (`app.py` -> `FEST_CONFIG`)**
   - `venue` (`[VENUE TO BE CONFIRMED]`)
   - `official_email` (`[OFFICIAL EMAIL TO BE CONFIRMED]`)
   - `official_phone` (`[OFFICIAL PHONE TO BE CONFIRMED]`)
   - `campus_address` (`[CAMPUS ADDRESS & HALL TO BE CONFIRMED]`)
3. **Events Catalog (`static/js/events.js` -> `EVENTS_DATA` & `app.py` -> `ALLOWED_EVENTS`)**
   - Final event names (`[EVENT 1: LINE FOLLOWER — NAME TBD]` through `[EVENT 6: EMBEDDED SPRINT — NAME TBD]`)
   - Rules & bot specifications (`[RULES TO BE CONFIRMED — ...]`)
   - Team size limits (`[TEAM SIZE: ...]`)
   - Prize pools (`[PRIZE TO BE CONFIRMED]`)
   - Event coordinator names & contacts (`[COORDINATOR NAME & CONTACT TBD]`)
4. **Schedule (`templates/index.html` -> `#schedule`)**
   - Day 1 & Day 2 dates (`[DATE TBD]`)
   - Start/end slot times (`[TIME TBD]`)
   - Specific halls/labs (`[MAIN AUDITORIUM TBD]`, `[ARENA / LAB TBD]`, `[CAD LAB TBD]`, `[ELECTRONICS LAB TBD]`, `[OUTDOOR GROUND TBD]`, `[MAIN ARENA TBD]`)
   - Session status (`Provisional` -> `Confirmed`)
5. **Registration Note (`templates/index.html` -> `#register`)**
   - Fee & check-in note (`[ORGANIZER TO CONFIRM]`)
6. **Sponsors (`templates/index.html` -> `#sponsors`)**
   - Title, Hardware, Innovation, and Community partner tiles (`[SPONSOR TO BE CONFIRMED]`)
7. **FAQ Answers (`templates/index.html` -> `#faq`)**
   - Eligibility / inter-college policy (`[ORGANIZER TO CONFIRM]`)
   - Cross-college team formation rules (`[ORGANIZER TO CONFIRM]`)
   - Registration fees & payment modes (`[ORGANIZER TO CONFIRM]`)
   - Safety gear & power socket specs (`[ORGANIZER TO CONFIRM]`)
   - Certificate formats (`[ORGANIZER TO CONFIRM]`)
   - Registration cutoff deadline & on-spot availability (`[ORGANIZER TO CONFIRM]`)
   - Campus directions & transit details (`[ORGANIZER TO CONFIRM]`)
