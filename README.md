# FactoSync (frontend prototype)

Gas goes. Power goes. Your shipment should not.
A Bangla-first web app that tells a garment or dyeing factory which order may be late, and what to run today. Frontend only. All data is sample data in `src/utils/data.js`.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static files in dist/
```

## Screens (hash routes)

| Route | Screen | What it does |
|---|---|---|
| `#tell` | ① Tell | Gas pressure, load-shedding hours, bill photo (fake AI read), area gas map |
| `#risk` | ② Risk | Orders ranked by risk, cost if late in taka, fabric-supplier warnings, buyer extension message |
| `#plan` | ③ Plan | Hourly gas/power forecast and a work plan the manager approves |
| `#rep` | ④ Report | Monthly lost hours, diesel cost, savings |

Also: Bangla/English switch, offline mode that queues submissions, installable (web manifest).

## Structure

```
src/
  components/  Sidebar, TopBar, BottomNav, NetBanner, OrderCard, Forecast, BarRow, Toast, Icon
  pages/       TellPage, RiskPage, PlanPage, ReportPage
  hooks/       useHashRoute (plain #name routing), useToast
  utils/       data.js (sample data), planner.js (risk + plan rules), i18n.js (Bangla/English text)
  styles/      global.css (tokens), app.css (layout + components)
  assets/      factory.svg (illustration)
public/        icon.svg, manifest.webmanifest
```

## Next steps for a real build

- Replace `utils/data.js` with API calls (Node.js + PostgreSQL).
- Replace the rules in `utils/planner.js` with the OR-Tools planner on the server.
- Add a service worker for true offline sync.

Font: Hind Siliguri (Google Fonts). Illustration and icons are drawn for this project.
