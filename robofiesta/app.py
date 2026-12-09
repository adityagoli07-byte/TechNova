"""
RoboFiesta Official Website — Flask Backend
Handles page rendering, registration API with SQLite persistence,
and Basic-Auth protected organizer CSV export and dashboard.
"""

from __future__ import annotations

import csv
import hmac
import io
import json
import os
import re
import sqlite3
from datetime import datetime, timezone
from functools import wraps
from pathlib import Path
from typing import Any

from flask import Flask, Response, g, jsonify, render_template, request
from markupsafe import escape

BASE_DIR = Path(__file__).resolve().parent
DATABASE_PATH = (
    Path("/tmp/registrations.db")
    if os.environ.get("VERCEL")
    else BASE_DIR / "registrations.db"
)

# ==============================================================================
# SINGLE EVENT & FEST CONFIGURATION
# Organizers: update these values once dates, venue, and contacts are confirmed.
# Leave "event_date" as None to display "[DATE TO BE CONFIRMED]" and pause countdown.
# ==============================================================================
FEST_CONFIG: dict[str, Any] = {
    "name": "RoboFiesta",
    "tagline": "Autonomous Minds. Precision Steel. Campus Arena.",
    "event_date": None,  # Example when confirmed: "2026-04-18T09:00:00+05:30"
    "event_date_display": "[DATE TO BE CONFIRMED]",
    "venue": "[VENUE TO BE CONFIRMED]",
    "official_email": "[OFFICIAL EMAIL TO BE CONFIRMED]",
    "official_phone": "[OFFICIAL PHONE TO BE CONFIRMED]",
    "campus_address": "[CAMPUS ADDRESS & HALL TO BE CONFIRMED]",
}

# Valid academic years accepted by the registration form
ALLOWED_YEARS = [
    "1st Year",
    "2nd Year",
    "3rd Year",
    "4th Year",
    "Postgraduate / Other",
]

# Server-side authoritative event catalog (mirrors static/js/events.js)
ALLOWED_EVENTS: dict[str, dict[str, Any]] = {
    "event-1": {
        "id": "event-1",
        "name": "[EVENT 1: LINE FOLLOWER — NAME TBD]",
        "category": "Autonomous",
        "is_team": True,
        "min_team_size": 2,
        "max_team_size": 4,
    },
    "event-2": {
        "id": "event-2",
        "name": "[EVENT 2: ROBO WARS — NAME TBD]",
        "category": "Combat",
        "is_team": True,
        "min_team_size": 2,
        "max_team_size": 5,
    },
    "event-3": {
        "id": "event-3",
        "name": "[EVENT 3: MAZE SOLVER — NAME TBD]",
        "category": "Autonomous",
        "is_team": True,
        "min_team_size": 2,
        "max_team_size": 3,
    },
    "event-4": {
        "id": "event-4",
        "name": "[EVENT 4: CAD & BOT DESIGN — NAME TBD]",
        "category": "Design",
        "is_team": False,
        "min_team_size": 1,
        "max_team_size": 1,
    },
    "event-5": {
        "id": "event-5",
        "name": "[EVENT 5: DRONE / RC TRACK — NAME TBD]",
        "category": "RC & Aerial",
        "is_team": True,
        "min_team_size": 2,
        "max_team_size": 4,
    },
    "event-6": {
        "id": "event-6",
        "name": "[EVENT 6: EMBEDDED SPRINT — NAME TBD]",
        "category": "Coding",
        "is_team": False,
        "min_team_size": 1,
        "max_team_size": 1,
    },
}

EMAIL_REGEX = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
PHONE_REGEX = re.compile(r"^\d{10}$")

app = Flask(__name__, static_folder="static", template_folder="templates")
app.config["MAX_CONTENT_LENGTH"] = 64 * 1024  # 64 KB cap on incoming requests


def get_db() -> sqlite3.Connection:
    """Return a request-scoped SQLite connection."""
    if "db" not in g:
        conn = sqlite3.connect(DATABASE_PATH)
        conn.row_factory = sqlite3.Row
        g.db = conn
    return g.db


@app.teardown_appcontext
def close_db(_exception: BaseException | None = None) -> None:
    """Close the request-scoped SQLite connection."""
    db = g.pop("db", None)
    if db is not None:
        db.close()


def init_db() -> None:
    """Create the registrations table if it does not already exist."""
    conn = sqlite3.connect(DATABASE_PATH)
    try:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS registrations (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                email_normalized TEXT NOT NULL,
                phone TEXT NOT NULL,
                college TEXT NOT NULL,
                year TEXT NOT NULL,
                event_id TEXT NOT NULL,
                event_name TEXT NOT NULL,
                team_name TEXT NOT NULL DEFAULT '',
                team_members_json TEXT NOT NULL DEFAULT '[]',
                created_at TEXT NOT NULL,
                UNIQUE(email_normalized, event_id)
            )
            """
        )
        conn.commit()
    finally:
        conn.close()


def _clean_str(value: Any) -> str:
    """Convert value to a trimmed string safely."""
    if not isinstance(value, str):
        return ""
    return value.strip()


def _normalize_phone(value: Any) -> str:
    """Remove spaces and hyphens from phone input for 10-digit validation."""
    raw = _clean_str(value)
    return re.sub(r"[\s\-()]+", "", raw)


def _sanitize_csv_cell(value: Any) -> str:
    """Neutralize spreadsheet formula prefixes in exported CSV cells."""
    text = str(value if value is not None else "")
    if text and text[0] in ("=", "+", "-", "@", "\t", "\r"):
        return "'" + text
    return text


def require_organizer_auth(view_func):
    """Protect organizer endpoints via HTTP Basic Auth against ORGANIZER_PASSWORD."""

    @wraps(view_func)
    def wrapped(*args, **kwargs):
        expected_pw = os.environ.get("ORGANIZER_PASSWORD", "")
        if not expected_pw:
            return (
                Response(
                    "Organizer access is disabled because ORGANIZER_PASSWORD is not configured.",
                    status=404,
                    mimetype="text/plain",
                )
            )

        auth = request.authorization
        if (
            auth is None
            or auth.password is None
            or not hmac.compare_digest(auth.password, expected_pw)
        ):
            return Response(
                "Authentication required.",
                status=401,
                headers={"WWW-Authenticate": 'Basic realm="RoboFiesta Organizer"'},
                mimetype="text/plain",
            )
        return view_func(*args, **kwargs)

    return wrapped


@app.get("/")
def index():
    """Serve the single-page RoboFiesta website."""
    return render_template("index.html", config=FEST_CONFIG, years=ALLOWED_YEARS)


@app.post("/api/register")
def api_register():
    """Validate and persist a fest registration to SQLite."""
    payload = request.get_json(silent=True)
    if not isinstance(payload, dict):
        return (
            jsonify(
                {
                    "ok": False,
                    "errors": {"general": "Invalid request format. Expected JSON."},
                }
            ),
            400,
        )

    errors: dict[str, str] = {}

    name = _clean_str(payload.get("name"))
    email = _clean_str(payload.get("email"))
    email_normalized = email.lower()
    phone = _normalize_phone(payload.get("phone"))
    college = _clean_str(payload.get("college"))
    year = _clean_str(payload.get("year"))
    event_id = _clean_str(payload.get("event"))
    team_name = _clean_str(payload.get("team_name"))
    raw_members = payload.get("team_members", [])

    # Core participant validations
    if not name:
        errors["name"] = "Full name is required."
    elif len(name) < 2 or len(name) > 100:
        errors["name"] = "Full name must be between 2 and 100 characters."

    if not email:
        errors["email"] = "Email address is required."
    elif len(email) > 150 or not EMAIL_REGEX.match(email):
        errors["email"] = "Enter a valid email address."

    if not phone:
        errors["phone"] = "Phone number is required."
    elif not PHONE_REGEX.match(phone):
        errors["phone"] = "Enter a valid 10-digit phone number."

    if not college:
        errors["college"] = "College or institution name is required."
    elif len(college) < 2 or len(college) > 150:
        errors["college"] = "College name must be between 2 and 150 characters."

    if year not in ALLOWED_YEARS:
        errors["year"] = "Select a valid academic year."

    event_meta = ALLOWED_EVENTS.get(event_id)
    if event_meta is None:
        errors["event"] = "Select a valid RoboFiesta event."

    # Team validations when a team event is selected
    cleaned_members: list[dict[str, str]] = []
    if event_meta is not None and event_meta["is_team"]:
        if not team_name:
            errors["team_name"] = "Team name is required for team events."
        elif len(team_name) < 2 or len(team_name) > 80:
            errors["team_name"] = "Team name must be between 2 and 80 characters."

        if not isinstance(raw_members, list):
            errors["team_members"] = "Team member details must be a list."
        else:
            min_extra = max(0, event_meta["min_team_size"] - 1)
            max_extra = max(0, event_meta["max_team_size"] - 1)

            if len(raw_members) < min_extra:
                errors["team_members"] = (
                    f"Add at least {min_extra} teammate(s) for this event."
                )
            elif len(raw_members) > max_extra:
                errors["team_members"] = (
                    f"Maximum {max_extra} additional teammate(s) allowed."
                )
            else:
                for idx, member in enumerate(raw_members, start=2):
                    if not isinstance(member, dict):
                        errors["team_members"] = "Invalid teammate entry."
                        break
                    m_name = _clean_str(member.get("name"))
                    m_email = _clean_str(member.get("email"))
                    if not m_name or len(m_name) < 2 or len(m_name) > 100:
                        errors["team_members"] = (
                            f"Member {idx} name must be between 2 and 100 characters."
                        )
                        break
                    if m_email and (
                        len(m_email) > 150 or not EMAIL_REGEX.match(m_email)
                    ):
                        errors["team_members"] = (
                            f"Member {idx} email must be a valid email address."
                        )
                        break
                    cleaned_members.append({"name": m_name, "email": m_email})
    else:
        team_name = ""
        cleaned_members = []

    if errors:
        return jsonify({"ok": False, "errors": errors}), 400

    assert event_meta is not None  # guaranteed by validation above

    db = get_db()
    try:
        existing = db.execute(
            "SELECT id FROM registrations WHERE email_normalized = ? AND event_id = ?",
            (email_normalized, event_id),
        ).fetchone()
        if existing is not None:
            return (
                jsonify(
                    {
                        "ok": False,
                        "errors": {
                            "email": "This email is already registered for the selected event."
                        },
                    }
                ),
                400,
            )

        created_at = datetime.now(timezone.utc).isoformat(timespec="seconds")
        cursor = db.execute(
            """
            INSERT INTO registrations (
                name, email, email_normalized, phone, college, year,
                event_id, event_name, team_name, team_members_json, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                name,
                email,
                email_normalized,
                phone,
                college,
                year,
                event_meta["id"],
                event_meta["name"],
                team_name,
                json.dumps(cleaned_members),
                created_at,
            ),
        )
        db.commit()
        new_id = cursor.lastrowid
    except sqlite3.IntegrityError:
        return (
            jsonify(
                {
                    "ok": False,
                    "errors": {
                        "email": "This email is already registered for the selected event."
                    },
                }
            ),
            400,
        )
    except sqlite3.Error:
        return (
            jsonify(
                {
                    "ok": False,
                    "errors": {
                        "general": "Could not save registration right now. Please try again."
                    },
                }
            ),
            500,
        )

    return (
        jsonify(
            {
                "ok": True,
                "message": (
                    f"Registration #{new_id} confirmed for {event_meta['name']}. "
                    "Keep your registration ID for check-in."
                ),
                "id": new_id,
            }
        ),
        201,
    )


@app.get("/admin/registrations.csv")
@require_organizer_auth
def admin_export_csv():
    """Export all registrations as a downloadable CSV for organizers."""
    db = get_db()
    rows = db.execute(
        """
        SELECT id, name, email, phone, college, year, event_id, event_name,
               team_name, team_members_json, created_at
        FROM registrations
        ORDER BY id ASC
        """
    ).fetchall()

    buffer = io.StringIO()
    writer = csv.writer(buffer)
    writer.writerow(
        [
            "ID",
            "Name",
            "Email",
            "Phone",
            "College",
            "Year",
            "Event ID",
            "Event Name",
            "Team Name",
            "Team Members",
            "Registered At (UTC)",
        ]
    )
    for row in rows:
        try:
            members = json.loads(row["team_members_json"] or "[]")
            members_text = "; ".join(
                f"{m.get('name', '')}"
                + (f" ({m.get('email')})" if m.get("email") else "")
                for m in members
            )
        except (ValueError, TypeError):
            members_text = ""

        writer.writerow(
            [
                _sanitize_csv_cell(row["id"]),
                _sanitize_csv_cell(row["name"]),
                _sanitize_csv_cell(row["email"]),
                _sanitize_csv_cell(row["phone"]),
                _sanitize_csv_cell(row["college"]),
                _sanitize_csv_cell(row["year"]),
                _sanitize_csv_cell(row["event_id"]),
                _sanitize_csv_cell(row["event_name"]),
                _sanitize_csv_cell(row["team_name"]),
                _sanitize_csv_cell(members_text),
                _sanitize_csv_cell(row["created_at"]),
            ]
        )

    return Response(
        buffer.getvalue(),
        mimetype="text/csv; charset=utf-8",
        headers={
            "Content-Disposition": 'attachment; filename="robofiesta-registrations.csv"',
            "Cache-Control": "no-store",
        },
    )


@app.get("/admin")
@require_organizer_auth
def admin_view():
    """Simple organizer dashboard showing registrations count and table."""
    db = get_db()
    rows = db.execute(
        """
        SELECT id, name, email, phone, college, year, event_name,
               team_name, team_members_json, created_at
        FROM registrations
        ORDER BY id DESC
        """
    ).fetchall()

    table_rows = []
    for row in rows:
        try:
            members = json.loads(row["team_members_json"] or "[]")
            members_text = ", ".join(m.get("name", "") for m in members)
        except (ValueError, TypeError):
            members_text = ""

        table_rows.append(
            f"<tr>"
            f"<td>{escape(row['id'])}</td>"
            f"<td>{escape(row['name'])}</td>"
            f"<td>{escape(row['email'])}</td>"
            f"<td>{escape(row['phone'])}</td>"
            f"<td>{escape(row['college'])}</td>"
            f"<td>{escape(row['year'])}</td>"
            f"<td>{escape(row['event_name'])}</td>"
            f"<td>{escape(row['team_name'] or '—')}</td>"
            f"<td>{escape(members_text or '—')}</td>"
            f"<td>{escape(row['created_at'])}</td>"
            f"</tr>"
        )

    html = f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>RoboFiesta Organizer Console</title>
  <style>
    body {{ font-family: system-ui, sans-serif; background: #0a0f1c; color: #f7f4ec; margin: 0; padding: 2rem; }}
    h1 {{ margin-top: 0; color: #ff6b1a; }}
    .actions {{ margin-bottom: 1.5rem; display: flex; gap: 1rem; align-items: center; flex-wrap: wrap; }}
    .btn {{ background: #ff6b1a; color: #0a0f1c; padding: 0.6rem 1rem; border-radius: 6px; text-decoration: none; font-weight: 700; }}
    .table-wrap {{ overflow-x: auto; border: 1px solid #263147; border-radius: 8px; }}
    table {{ width: 100%; border-collapse: collapse; font-size: 0.9rem; }}
    th, td {{ padding: 0.65rem 0.75rem; border-bottom: 1px solid #1e293b; text-align: left; }}
    th {{ background: #111827; color: #a3e635; }}
  </style>
</head>
<body>
  <h1>RoboFiesta — Organizer Registrations</h1>
  <div class="actions">
    <span>Total registrations: <strong>{len(rows)}</strong></span>
    <a class="btn" href="/admin/registrations.csv">Download CSV</a>
    <a class="btn" style="background:#1e293b;color:#f7f4ec;" href="/">Back to Site</a>
  </div>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>ID</th><th>Name</th><th>Email</th><th>Phone</th>
          <th>College</th><th>Year</th><th>Event</th>
          <th>Team</th><th>Teammates</th><th>Created (UTC)</th>
        </tr>
      </thead>
      <tbody>
        {"".join(table_rows) if table_rows else '<tr><td colspan="10">No registrations yet.</td></tr>'}
      </tbody>
    </table>
  </div>
</body>
</html>"""
    return Response(html, mimetype="text/html; charset=utf-8", headers={"Cache-Control": "no-store"})


@app.errorhandler(404)
def handle_404(_err):
    """Avoid leaking internal structure on missing routes."""
    if request.path.startswith("/api/"):
        return jsonify({"ok": False, "errors": {"general": "Endpoint not found."}}), 404
    return Response("Not found.", status=404, mimetype="text/plain")


@app.errorhandler(500)
def handle_500(_err):
    """Never expose raw server tracebacks to clients."""
    if request.path.startswith("/api/"):
        return (
            jsonify(
                {
                    "ok": False,
                    "errors": {"general": "Unexpected server error. Please try again."},
                }
            ),
            500,
        )
    return Response("Internal server error.", status=500, mimetype="text/plain")


# Initialize SQLite schema automatically on import / startup
init_db()

if __name__ == "__main__":
    port = int(os.environ.get("PORT", "5000"))
    app.run(host="127.0.0.1", port=port, debug=False)
