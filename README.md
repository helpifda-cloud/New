# COUTURE D'OR — Luxury Fashion Event App

Mobile-friendly Progressive Web App (PWA) prototype featuring Participants, Live Voting, Results Podium, Awards & Prizes, Events Countdown, Registration Form, Personalized Certificate (QR + Print/PDF), Jury Panel, Sponsors, Gallery, Videos with interactive **Music Selector**, and Support (FAQ + Live Chat).

## Install as Mobile App (PWA)
- **Android (Chrome)**: Open the deployed URL and tap **Install App** inside the app menu or sidebar.
- **iPhone / iPad (Safari)**: Tap **Share → Add to Home Screen**.

## GitHub Actions Workflow (Download Ready Build)
Every push to `main` (or manual run via **Actions → Build & Download COUTURE D'OR App → Run workflow**) generates two downloadable artifacts:
1. **`couture-dor-web-app-build`** — ready-to-host production PWA (`dist/`)
2. **`couture-dor-source-code`** — clean source ZIP archive

To enable automatic live hosting, go to **Repository Settings → Pages → Source** and choose **GitHub Actions**.

## Local Development
```bash
npm install
npm run dev
npm run build
```
