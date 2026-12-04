# MusicBlast 2027 — Music Festival Website

A promotional static website for **MusicBlast 2027**, featuring an HTML5 `<video>` trailer, a live JavaScript countdown timer, client-side validated pass registration, and a printable digital pass confirmation page.

## Features

- **Official Video Trailer (`<video>`):** Embedded HTML5 video player with poster art, controls, and a custom animated trailer (`assets/musicblast-trailer.mp4`).
- **Live JavaScript Countdown Timer:** Real-time countdown displaying Days, Hours, Minutes, and Seconds until gates open on **July 16, 2027 at 6:00 PM**.
- **Validated Registration Form:** Checks full name, email format, phone digit count, minimum age (18+), pass tier selection, ticket quantity (1–6), stage preference, and terms acceptance with accessible inline error messages and live total calculation.
- **Confirmation Page (`confirmation.html`):** Displays the generated booking reference ID (`MB-2027-XXXXXX`), attendee summary, and a print/save option.

## Project Structure

```text
musicblast/
├── assets/
│   ├── musicblast-trailer.mp4
│   └── trailer-poster.svg
├── css/
│   └── styles.css
├── js/
│   ├── confirmation.js
│   └── main.js
├── confirmation.html
├── index.html
├── .gitignore
└── README.md
```

## Running Locally

Open `index.html` directly in your browser, or serve the folder with any static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.
Website redeployment update.
