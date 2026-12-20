# 🚂 Platform 1904

> **The Express Route from Bethune-Cookman University to Corporate America.**

**Platform 1904** is a curated, interactive opportunity portal built on the Bethune-Cookman University (B-CU) campus for B-CU students. Designed with a moody midnight-express aesthetic, the platform turns the job and scholarship search into a smooth horizontal journey across three distinct stops.

🔗 **Live Site:** `https://<your-username>.github.io/<repo-name>/`

---

## ✨ Features

- **Horizontal Train-Track Navigation:** Smooth, scroll-linked Framer Motion transitions on desktop (gracefully adapting to vertical sections on mobile) with a persistent route progress rail and keyboard arrow navigation.
- **Three Curated Carriages:**
  - **Carriage 01 — Scholarships & Funding:** Fuel for the journey.
  - **Carriage 02 — No-Experience Roles:** First step onto the platform.
  - **Carriage 03 — Internships & Full-Time Roles:** Final destination: Corporate America.
- **Search, Filter & Save:** Lightweight search bar, tag filter pills (`HBCU`, `Remote`, `Finance`, `Freshman Friendly`), and client-side bookmarking via `localStorage`—no login required.
- **Static JSON Data Layer:** Powered by a single `public/data.json` file for fast loading and effortless updates from Excel or CSV.
- **Accessible & Responsive:** Built with hardware-accelerated animations, keyboard focus states, and `prefers-reduced-motion` support.

---

## 🛠️ Tech Stack

- **Frontend:** React (Vite)
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Hosting:** GitHub Pages (via GitHub Actions)

---

## 📂 Updating Opportunities (`public/data.json`)

All listings are stored in `public/data.json`. Each entry follows this schema:

```json
{
  "id": "unique-id",
  "title": "Summer 2027 Analyst Program",
  "organization": "Example Firm",
  "category": "internship_fulltime",
  "deadline": "Jan 15, 2027",
  "location": "New York, NY",
  "compensation": "$40/hr",
  "link": "[https://example.com/apply](https://example.com/apply)",
  "tags": ["Finance", "HBCU"]
}
