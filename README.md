# Platform 1904

**The Express Route from Bethune-Cookman University to Corporate America.**

Platform 1904 is a career portal built at Bethune-Cookman University (B-CU) for B-CU students. It collects scholarship platforms, no-experience roles, and internship and full-time resources in one place, presented as a midnight express train.

**Live site:** https://fmhende.github.io/Platform1904/

## What's on the train

| Carriage | Track | Contents |
| --- | --- | --- |
| 01 | Scholarships & Funding | Scholarship search platforms and application trackers |
| 02 | No-Experience Roles | Externships, micro-internships, campus ambassador programs |
| 03 | Internships & Full-Time Roles | Internship and job trackers, recruiter outreach tools |

## Features

- Search and tag filters on every carriage: All, HBCU, Remote, Finance, Freshman Friendly, Saved
- Bookmark any opportunity. Bookmarks are stored in your own browser, so no login is needed.
- Route progress rail at the top with click-to-jump and left/right arrow key navigation
- Desktop with a mouse or trackpad: scrolling down moves the train sideways through the carriages, and a two-finger horizontal swipe moves one carriage at a time
- Phones and tablets: native left/right swiping between carriages, with each carriage scrolling vertically
- Respects reduced-motion settings and has visible keyboard focus states

## Tech stack

React (Vite), Tailwind CSS, Framer Motion, lucide-react. Fonts: Playfair Display and Plus Jakarta Sans.

## Repository layout

```
Platform1904/
├── .github/workflows/deploy.yml   Builds and deploys to GitHub Pages on every push to main
├── README.md
└── platform-1904/                 The app
    ├── public/data.json           All opportunity data
    ├── scripts/csv_to_json.py     Converts a CSV exported from Excel into data.json
    ├── src/                       App.jsx and components
    └── package.json
```

## Run it locally

Requires Node.js 18 or newer.

```bash
cd platform-1904
npm install
npm run dev
```

Open the address that Vite prints, usually http://localhost:5173.

## Update the opportunities

All content lives in `platform-1904/public/data.json`. Each entry looks like this:

```json
{
  "id": "sch-example",
  "title": "Example Scholarship",
  "organization": "Example Foundation",
  "category": "scholarship",
  "deadline": "Jan 15, 2027",
  "location": "Remote",
  "compensation": "$5,000",
  "link": "https://example.com/apply",
  "tags": ["Finance", "Freshman Friendly", "HBCU"],
  "description": "One or two sentences about the opportunity.",
  "featured": true
}
```

- `category` must be `scholarship`, `no_experience` or `internship_fulltime`.
- `compensation`, `description` and `featured` are optional. `featured` shows the maroon Featured badge.
- Each `id` must be unique.
- The filter pills match tags exactly. "Remote" also matches any location that contains "remote" or "online".

### Updating from Excel

Keep one sheet with these column headers: `title, organization, category, link, deadline, location, compensation, tags, description, featured`. Separate tags with semicolons, for example `Finance;HBCU`. Export the sheet as CSV, then from the `platform-1904` folder run:

```bash
python3 scripts/csv_to_json.py opportunities.csv
```

Commit the updated `data.json`. The site rebuilds on its own.

### Editing on GitHub without a terminal

Open `platform-1904/public/data.json` in the repo, click the pencil icon, make the change, and commit. Be careful with commas and quotation marks, because one missing comma breaks the whole file. If the site shows "The timetable didn't load", the JSON has a typo.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the app and publishes it to GitHub Pages. One-time setup: in the repo, go to Settings → Pages and set Source to **GitHub Actions**. Progress is visible in the Actions tab.

If the repository is renamed, the site address changes with it. The app uses relative paths, so no code changes are needed.

## Submit an opportunity

Know a scholarship, role or program that belongs on this route? Use the "Submit an Opportunity" button at the bottom of the site, or open an issue in this repository with the title, organization, category, deadline, location and link.

## Credits

Built by Farai Mhende at Bethune-Cookman University.
