# Platform 1904

The express route from B-CU to Corporate America. React (Vite) + Tailwind + Framer Motion.

## Run locally
```bash
npm install
npm run dev
```

## Update the data
All content lives in `public/data.json`. Two ways to change it:

1. Edit the JSON directly (one object per opportunity; see the schema below).
2. Keep one clean sheet in Excel with these headers, export it as CSV, and run the converter:
   `title, organization, category, link, deadline, location, compensation, tags, description, featured`
   ```bash
   python3 scripts/csv_to_json.py opportunities.csv
   ```
   - `category` must be `scholarship`, `no_experience` or `internship_fulltime`
   - `tags` are separated by semicolons: `Finance;Freshman Friendly;HBCU`
   - `featured` = `yes` shows the maroon Featured badge
   - empty `deadline` becomes `Rolling`, empty `location` becomes `Remote`

Filter pills match these tags exactly: HBCU, Finance, Freshman Friendly. "Remote" also matches any location containing "remote" or "online".

## Deploy to GitHub Pages
1. Create a GitHub repo and push this folder to the `main` branch.
2. In the repo go to Settings → Pages → Build and deployment → Source: **GitHub Actions**.
3. Every push to `main` now builds and publishes. The site appears at `https://<username>.github.io/<repo>/`.

Before launch, set the tip-submission address at the top of `src/components/FooterTerminus.jsx`.
