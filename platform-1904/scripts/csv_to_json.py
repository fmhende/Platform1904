#!/usr/bin/env python3
"""Convert a clean opportunities CSV (exported from Excel) to public/data.json.

Usage:  python3 scripts/csv_to_json.py opportunities.csv

Required columns: title, organization, category, link
Optional columns: id, deadline, location, compensation, tags, description, featured
  category  -> scholarship | no_experience | internship_fulltime
  tags      -> separated by semicolons, e.g. Finance;Freshman Friendly;HBCU
  featured  -> yes / true / 1 to show the maroon Featured badge
"""
import csv, json, re, sys

CATS = {"scholarship", "no_experience", "internship_fulltime"}

def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:48]

def main(path):
    rows, seen = [], set()
    with open(path, newline="", encoding="utf-8-sig") as f:
        for n, r in enumerate(csv.DictReader(f), start=2):
            r = {(k or "").strip().lower(): (v or "").strip() for k, v in r.items()}
            if not r.get("title") or not r.get("link"):
                print(f"row {n}: skipped (needs title and link)"); continue
            cat = r.get("category", "").lower()
            if cat not in CATS:
                print(f"row {n}: skipped, category must be one of {sorted(CATS)}"); continue
            id_ = r.get("id") or slug(f'{r.get("organization","")}-{r["title"]}')
            while id_ in seen: id_ += "-2"
            seen.add(id_)
            rec = {
                "id": id_, "title": r["title"], "organization": r.get("organization", ""),
                "category": cat, "deadline": r.get("deadline") or "Rolling",
                "location": r.get("location") or "Remote", "link": r["link"],
                "tags": [t.strip() for t in r.get("tags", "").split(";") if t.strip()],
            }
            if r.get("compensation"): rec["compensation"] = r["compensation"]
            if r.get("description"): rec["description"] = r["description"]
            if r.get("featured", "").lower() in {"yes", "true", "1", "y"}: rec["featured"] = True
            rows.append(rec)
    with open("public/data.json", "w", encoding="utf-8") as f:
        json.dump(rows, f, indent=2, ensure_ascii=False)
    print(f"Wrote {len(rows)} records to public/data.json")

if __name__ == "__main__":
    if len(sys.argv) != 2: sys.exit(__doc__)
    main(sys.argv[1])
