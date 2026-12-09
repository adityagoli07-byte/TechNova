/**
 * ============================================================================
 * ROBOFIESTA 2027 — CENTRAL CONFIGURATION FILE
 * ============================================================================
 * Edit ONLY this file to update fest dates, venue, fees, deadlines, statistics,
 * RVITM details, event rulebooks, schedule slots, sponsors, team, and contacts.
 *
 * IMPORTANT: Placeholder strings wrapped in [BRACKETS] indicate unconfirmed
 * official details that organizers should replace before public launch.
 * ============================================================================
 */

"use strict";

window.ROBOFIESTA_CONFIG = {
  branding: {
    festTitle: "ROBOFIESTA 2027",
    organizedByPrefix: "Organized by RVITM",
    organizedBy: "Organized by RVITM",
    institutionShort: "RVITM",
    institutionFull: "R.V. Institute of Technology and Management (RVITM)",
    locationShort: "Bengaluru, Karnataka, India",
    location: "Bengaluru, Karnataka, India",
    festType: "Technical and Robotics Fest",
    heroEyebrow: "TECHNICAL & ROBOTICS FEST • BENGALURU, KARNATAKA, INDIA",
    heroHeadingLead: "WHERE INNOVATION MEETS",
    heroHeadingAccent: "ROBOTICS",
    heroSubtitle:
      "Experience the future of technology, creativity and intelligent machines at RoboFiesta 2027.",
    aboutSummary:
      "RoboFiesta is a technical and robotics fest organized by R.V. Institute of Technology and Management (RVITM), Bengaluru.",
    editionTag: "2027 EDITION",
  },

  countdown: {
    /**
     * All dates/times use Asia/Kolkata (+05:30 IST).
     * These tentative 2027 dates are configurable in one place until confirmed.
     */
    timezone: "Asia/Kolkata",
    startDateTime: "2027-01-10T10:00:00+05:30", // Fest Starting Date: 10/01/2027, 10:00 AM IST
    endDateTime: "2027-01-11T18:00:00+05:30",   // Fest Ending Date:   11/01/2027, 06:00 PM IST
    registrationDeadline: "2027-01-08T23:59:59+05:30", // Registration Deadline: 08/01/2027 IST
    registrationDeadlineDisplay: "08/01/2027 (Tentative — To Be Confirmed)",
    targetLabel: "10/01/2027 • 10:00 AM IST (Tentative)",
    liveMessage: "Registration/Fest is Live!",
    completedMessage: "Event Completed",
    registrationClosedMessage: "Registration Deadline Reached",
  },

  festInfo: {
    startingDate: "10/01/2027 (Tentative — To Be Confirmed)",
    endingDate: "11/01/2027 (Tentative — To Be Confirmed)",
    dates: "10/01/2027 – 11/01/2027 (Tentative)",
    venue: "Auditorium, RVITM",
    venueFull: "Auditorium, RVITM • Bengaluru, Karnataka, India",
    registrationDeadline: "08/01/2027 (Tentative)",
    registrationFees: "[REGISTRATION FEES PLACEHOLDER]",
    eventTimings: "10:00 AM – 6:00 PM IST (Daily)",
    organizingDepartment: "[ORGANIZING DEPARTMENT PLACEHOLDER]",
  },

  /**
   * Animated Statistics (6 cards).
   * Set `target` to a positive integer (e.g. 500) to animate counting up;
   * leave `target: null` to display the clearly marked placeholder string.
   */
  statistics: [
    {
      id: "participants",
      label: "Total Participants",
      icon: "fa-solid fa-users",
      target: null,
      suffix: "+",
      placeholder: "[TOTAL PARTICIPANTS]",
    },
    {
      id: "events",
      label: "Total Events",
      icon: "fa-solid fa-calendar-check",
      target: null,
      suffix: "+",
      placeholder: "[TOTAL EVENTS]",
    },
    {
      id: "colleges",
      label: "Participating Colleges",
      icon: "fa-solid fa-building-columns",
      target: null,
      suffix: "+",
      placeholder: "[PARTICIPATING COLLEGES]",
    },
    {
      id: "teams",
      label: "Total Teams",
      icon: "fa-solid fa-people-group",
      target: null,
      suffix: "+",
      placeholder: "[TOTAL TEAMS]",
    },
    {
      id: "prizes",
      label: "Total Prize Pool",
      icon: "fa-solid fa-trophy",
      target: null,
      suffix: "+",
      placeholder: "[TOTAL PRIZE POOL]",
    },
    {
      id: "workshops",
      label: "Workshops",
      icon: "fa-solid fa-gears",
      target: null,
      suffix: "+",
      placeholder: "[WORKSHOPS]",
    },
  ],

  rvitm: {
    name: "R.V. Institute of Technology and Management (RVITM)",
    shortName: "RVITM",
    address: "Chaithanya Layout, 8th Phase, JP Nagar, Bengaluru, Karnataka – 560076",
    overview:
      "R.V. Institute of Technology and Management (RVITM), located in JP Nagar 8th Phase, Bengaluru, is an engineering institution dedicated to hands-on technical education, applied research, and interdisciplinary innovation.",
    campusInfo:
      "The RVITM Bengaluru campus hosts RoboFiesta 2027 across its laboratories, seminar halls, and open innovation arenas — [SPECIFIC CAMPUS HALLS PLACEHOLDER].",
    officialWebsite: "https://rvitm.edu.in/",
    mapsDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=RV+Institute+of+Technology+and+Management+JP+Nagar+Bengaluru+560076",
  },

  events: {
    "robo-wars": {
      name: "Robo Wars",
      category: "robotics",
      categoryLabel: "Robotics",
      shortDescription:
        "[EVENT DESCRIPTION PLACEHOLDER] Custom combat robots clash inside a reinforced arena at RVITM in a battle of engineering and durability.",
      description:
        "[EVENT DESCRIPTION PLACEHOLDER] — Custom-built combat robots go head-to-head inside a secured arena at RVITM, Bengaluru. Design for durability, traction, and mechanical dominance.",
      teamSize: "[TEAM SIZE PLACEHOLDER]",
      minTeamSize: 2,
      maxTeamSize: 5,
      registrationFee: "[REGISTRATION FEE PLACEHOLDER]",
      prizeMoney: "[PRIZE MONEY PLACEHOLDER]",
      coordinator: "[COORDINATOR NAME & CONTACT PLACEHOLDER]",
      rules: [
        "[WEIGHT & DIMENSION LIMITS PLACEHOLDER]",
        "[ALLOWED WEAPONRY & SAFETY INSPECTION PLACEHOLDER]",
        "[MATCH DURATION & KNOCKOUT SCORING PLACEHOLDER]",
        "[BATTERY & VOLTAGE RESTRICTIONS PLACEHOLDER]",
      ],
    },
    "line-follower": {
      name: "Line Follower Challenge",
      category: "robotics",
      categoryLabel: "Robotics",
      shortDescription:
        "[EVENT DESCRIPTION PLACEHOLDER] High-speed autonomous bots track intricate paths using precision sensor arrays and PID control.",
      description:
        "[EVENT DESCRIPTION PLACEHOLDER] — Autonomous robots race along a winding track with sharp turns and intersections using sensor calibration and control algorithms.",
      teamSize: "[TEAM SIZE PLACEHOLDER]",
      minTeamSize: 1,
      maxTeamSize: 4,
      registrationFee: "[REGISTRATION FEE PLACEHOLDER]",
      prizeMoney: "[PRIZE MONEY PLACEHOLDER]",
      coordinator: "[COORDINATOR NAME & CONTACT PLACEHOLDER]",
      rules: [
        "[BOT DIMENSION & SENSOR PLACEMENT PLACEHOLDER]",
        "[AUTONOMOUS OPERATION & NO REMOTE CONTROL RULE PLACEHOLDER]",
        "[TRACK TIME TRIALS & PENALTY SCORING PLACEHOLDER]",
        "[CALIBRATION & RETRY LIMIT PLACEHOLDER]",
      ],
    },
    "robo-soccer": {
      name: "Robo Soccer",
      category: "robotics",
      categoryLabel: "Robotics",
      shortDescription:
        "[EVENT DESCRIPTION PLACEHOLDER] Agile manual or autonomous bots dribble, defend, and score in a fast-paced robotic pitch showdown.",
      description:
        "[EVENT DESCRIPTION PLACEHOLDER] — Fast-paced robotic soccer tournament testing maneuvering speed, ball control, and tactical teamwork on the pitch.",
      teamSize: "[TEAM SIZE PLACEHOLDER]",
      minTeamSize: 2,
      maxTeamSize: 4,
      registrationFee: "[REGISTRATION FEE PLACEHOLDER]",
      prizeMoney: "[PRIZE MONEY PLACEHOLDER]",
      coordinator: "[COORDINATOR NAME & CONTACT PLACEHOLDER]",
      rules: [
        "[BOT SIZE, WEIGHT & KICKER MECHANISM PLACEHOLDER]",
        "[MATCH HALVES & GOAL SCORING RULES PLACEHOLDER]",
        "[WIRED / WIRELESS CONTROL GUIDELINES PLACEHOLDER]",
        "[FOULS, RESTARTS & TIE-BREAKER PLACEHOLDER]",
      ],
    },
    "coding-challenge": {
      name: "Coding Challenge",
      category: "coding",
      categoryLabel: "Coding",
      shortDescription:
        "[EVENT DESCRIPTION PLACEHOLDER] Solve algorithmic puzzles, optimize logic, and race the clock in a high-stakes programming sprint.",
      description:
        "[EVENT DESCRIPTION PLACEHOLDER] — Competitive programming contest focused on algorithms, data structures, and rapid problem-solving.",
      teamSize: "[TEAM SIZE PLACEHOLDER]",
      minTeamSize: 1,
      maxTeamSize: 2,
      registrationFee: "[REGISTRATION FEE PLACEHOLDER]",
      prizeMoney: "[PRIZE MONEY PLACEHOLDER]",
      coordinator: "[COORDINATOR NAME & CONTACT PLACEHOLDER]",
      rules: [
        "[SUPPORTED PROGRAMMING LANGUAGES PLACEHOLDER]",
        "[ROUND DURATION & PROBLEM FORMAT PLACEHOLDER]",
        "[PLAGIARISM & CODE INTEGRITY GUIDELINES PLACEHOLDER]",
        "[SCORING & TIME-PENALTY TIEBREAKER PLACEHOLDER]",
      ],
    },
    "innovation-expo": {
      name: "Innovation Expo",
      category: "innovation",
      categoryLabel: "Innovation",
      shortDescription:
        "[EVENT DESCRIPTION PLACEHOLDER] Present working hardware prototypes, smart IoT systems, and disruptive tech ideas to judges.",
      description:
        "[EVENT DESCRIPTION PLACEHOLDER] — Exhibition platform at RVITM for teams to demonstrate working hardware prototypes, robotics solutions, and smart engineering projects.",
      teamSize: "[TEAM SIZE PLACEHOLDER]",
      minTeamSize: 1,
      maxTeamSize: 4,
      registrationFee: "[REGISTRATION FEE PLACEHOLDER]",
      prizeMoney: "[PRIZE MONEY PLACEHOLDER]",
      coordinator: "[COORDINATOR NAME & CONTACT PLACEHOLDER]",
      rules: [
        "[PROTOTYPE READINESS & DEMO SETUP PLACEHOLDER]",
        "[PITCH DURATION & Q&A FORMAT PLACEHOLDER]",
        "[JUDGING CRITERIA: INNOVATION, FEASIBILITY, IMPACT PLACEHOLDER]",
        "[POWER & TABLE SPACE ALLOCATION PLACEHOLDER]",
      ],
    },
    "tech-quiz": {
      name: "Tech Quiz",
      category: "quiz",
      categoryLabel: "Quiz",
      shortDescription:
        "[EVENT DESCRIPTION PLACEHOLDER] Put your knowledge of robotics, AI, computing history, and emerging tech to the ultimate test.",
      description:
        "[EVENT DESCRIPTION PLACEHOLDER] — Multi-round quiz covering robotics, AI, electronics, computing breakthroughs, and engineering trivia.",
      teamSize: "[TEAM SIZE PLACEHOLDER]",
      minTeamSize: 1,
      maxTeamSize: 2,
      registrationFee: "[REGISTRATION FEE PLACEHOLDER]",
      prizeMoney: "[PRIZE MONEY PLACEHOLDER]",
      coordinator: "[COORDINATOR NAME & CONTACT PLACEHOLDER]",
      rules: [
        "[PRELIMINARY & FINALS ROUND STRUCTURE PLACEHOLDER]",
        "[BUZZER & NEGATIVE MARKING RULES PLACEHOLDER]",
        "[NO EXTERNAL ELECTRONIC DEVICES POLICY PLACEHOLDER]",
        "[QUIZMASTER FINAL DECISION CLAUSE PLACEHOLDER]",
      ],
    },
  },

  schedule: {
    day1DatePlaceholder: "10/01/2027 (Tentative)",
    day2DatePlaceholder: "11/01/2027 (Tentative)",
    days: {
      day1: {
        label: "Day 1",
        dateDisplay: "10/01/2027 (Tentative)",
        slots: [
          {
            name: "Registration and Inauguration Ceremony",
            startTime: "10:00 AM",
            endTime: "10:45 AM",
            startIso: "2027-01-10T10:00:00+05:30",
            endIso: "2027-01-10T10:45:00+05:30",
            venue: "Auditorium, RVITM",
            category: "Ceremony",
            icon: "fa-solid fa-microphone-lines",
            description: "[SAMPLE SLOT] Participant check-in, welcome briefing, and inauguration of RoboFiesta 2027.",
          },
          {
            name: "Robotics Workshop",
            startTime: "10:45 AM",
            endTime: "12:30 PM",
            startIso: "2027-01-10T10:45:00+05:30",
            endIso: "2027-01-10T12:30:00+05:30",
            venue: "Auditorium, RVITM",
            category: "Workshop",
            icon: "fa-solid fa-microchip",
            description: "[SAMPLE SLOT] Hands-on robotics session covering sensors, embedded control, and automation.",
          },
          {
            name: "Lunch Break",
            startTime: "12:30 PM",
            endTime: "01:30 PM",
            startIso: "2027-01-10T12:30:00+05:30",
            endIso: "2027-01-10T13:30:00+05:30",
            venue: "RVITM Campus",
            category: "Break",
            icon: "fa-solid fa-utensils",
            description: "[SAMPLE SLOT] Midday break for refreshments, networking, and afternoon bot calibration.",
          },
          {
            name: "Robo Wars",
            startTime: "01:30 PM",
            endTime: "03:30 PM",
            startIso: "2027-01-10T13:30:00+05:30",
            endIso: "2027-01-10T15:30:00+05:30",
            venue: "Auditorium, RVITM",
            category: "Robotics",
            icon: "fa-solid fa-robot",
            description: "[SAMPLE SLOT] High-intensity arena combat rounds featuring custom-engineered battle robots.",
          },
          {
            name: "Coding Challenge",
            startTime: "03:30 PM",
            endTime: "05:15 PM",
            startIso: "2027-01-10T15:30:00+05:30",
            endIso: "2027-01-10T17:15:00+05:30",
            venue: "RVITM Lab — [LAB PLACEHOLDER]",
            category: "Coding",
            icon: "fa-solid fa-code",
            description: "[SAMPLE SLOT] Timed algorithmic coding sprint testing logic, optimization, and speed.",
          },
          {
            name: "Day 1 Closing",
            startTime: "05:15 PM",
            endTime: "06:00 PM",
            startIso: "2027-01-10T17:15:00+05:30",
            endIso: "2027-01-10T18:00:00+05:30",
            venue: "Auditorium, RVITM",
            category: "Ceremony",
            icon: "fa-solid fa-flag-checkered",
            description: "[SAMPLE SLOT] Day 1 wrap-up, leaderboard summary, and announcements for Day 2.",
          },
        ],
      },
      day2: {
        label: "Day 2",
        dateDisplay: "11/01/2027 (Tentative)",
        slots: [
          {
            name: "Day 2 Welcome & Track Inspection",
            startTime: "10:00 AM",
            endTime: "10:30 AM",
            startIso: "2027-01-11T10:00:00+05:30",
            endIso: "2027-01-11T10:30:00+05:30",
            venue: "Auditorium, RVITM",
            category: "General",
            icon: "fa-solid fa-door-open",
            description: "[SAMPLE SLOT] Morning welcome, hardware inspection, and Day 2 competition briefing.",
          },
          {
            name: "Line Follower Challenge",
            startTime: "10:30 AM",
            endTime: "12:30 PM",
            startIso: "2027-01-11T10:30:00+05:30",
            endIso: "2027-01-11T12:30:00+05:30",
            venue: "Auditorium, RVITM",
            category: "Robotics",
            icon: "fa-solid fa-route",
            description: "[SAMPLE SLOT] Autonomous line-tracking speed trials across sharp curves and junctions.",
          },
          {
            name: "Lunch Break",
            startTime: "12:30 PM",
            endTime: "01:30 PM",
            startIso: "2027-01-11T12:30:00+05:30",
            endIso: "2027-01-11T13:30:00+05:30",
            venue: "RVITM Campus",
            category: "Break",
            icon: "fa-solid fa-utensils",
            description: "[SAMPLE SLOT] Midday break and setup window for afternoon showcases.",
          },
          {
            name: "Robo Soccer",
            startTime: "01:30 PM",
            endTime: "03:15 PM",
            startIso: "2027-01-11T13:30:00+05:30",
            endIso: "2027-01-11T15:15:00+05:30",
            venue: "Auditorium, RVITM",
            category: "Robotics",
            icon: "fa-solid fa-futbol",
            description: "[SAMPLE SLOT] Knock-out robotic soccer matches testing agility, control, and teamwork.",
          },
          {
            name: "Innovation Expo & Tech Quiz",
            startTime: "03:15 PM",
            endTime: "05:00 PM",
            startIso: "2027-01-11T15:15:00+05:30",
            endIso: "2027-01-11T17:00:00+05:30",
            venue: "Auditorium, RVITM",
            category: "Innovation",
            icon: "fa-solid fa-lightbulb",
            description: "[SAMPLE SLOT] Hardware prototype showcase, IoT demonstrations, and Tech Quiz finals.",
          },
          {
            name: "Prize Distribution & Closing Ceremony",
            startTime: "05:00 PM",
            endTime: "06:00 PM",
            startIso: "2027-01-11T17:00:00+05:30",
            endIso: "2027-01-11T18:00:00+05:30",
            venue: "Auditorium, RVITM",
            category: "Awards",
            icon: "fa-solid fa-trophy",
            description: "[SAMPLE SLOT] Felicitation of winning teams and official closing ceremony of RoboFiesta 2027.",
          },
        ],
      },
    },
  },

  organizingTeam: [
    {
      role: "Faculty Coordinator",
      name: "[FACULTY COORDINATOR NAME]",
      affiliation: "RVITM • [DEPARTMENT PLACEHOLDER]",
      contact: "[COORDINATOR EMAIL / PHONE PLACEHOLDER]",
      icon: "fa-solid fa-chalkboard-user",
    },
    {
      role: "Student Lead",
      name: "[STUDENT LEAD NAME]",
      affiliation: "RVITM • [BRANCH & YEAR PLACEHOLDER]",
      contact: "[STUDENT LEAD CONTACT PLACEHOLDER]",
      icon: "fa-solid fa-user-astronaut",
    },
    {
      role: "Technical Head",
      name: "[TECHNICAL HEAD NAME]",
      affiliation: "RVITM • [BRANCH & YEAR PLACEHOLDER]",
      contact: "[TECHNICAL HEAD CONTACT PLACEHOLDER]",
      icon: "fa-solid fa-microchip",
    },
    {
      role: "Robotics & Arena Lead",
      name: "[ROBOTICS LEAD NAME]",
      affiliation: "RVITM • [BRANCH & YEAR PLACEHOLDER]",
      contact: "[ROBOTICS LEAD CONTACT PLACEHOLDER]",
      icon: "fa-solid fa-robot",
    },
  ],

  contact: {
    organizerName: "[FEST COORDINATOR NAME PLACEHOLDER]",
    email: "[FEST CONTACT EMAIL PLACEHOLDER]",
    phone: "[FEST CONTACT PHONE PLACEHOLDER]",
    address: "R.V. Institute of Technology and Management (RVITM), Chaithanya Layout, 8th Phase, JP Nagar, Bengaluru, Karnataka – 560076",
    mapsDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=RV+Institute+of+Technology+and+Management+JP+Nagar+Bengaluru+560076",
    socials: {
      instagram: "",
      linkedin: "",
      twitter: "",
      github: "",
      youtube: "",
    },
  },
};
