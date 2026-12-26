![SwiftLoan logo](swiftloan-logo.png)

# SwiftLoan — Loan Review Workflow

A responsive full-stack portfolio project demonstrating a loan officer dashboard, application review workflow, data visualization and a serverless API using fictional cases and Indian rupee (INR) formatting.

**Live demo:** [Open SwiftLoan](https://loan-approval-app-mu.vercel.app/)

## Screenshots

| Desktop interface | Mobile interface |
| :---: | :---: |
| <a href="screenshots/dashboard-desktop.png"><img src="screenshots/dashboard-desktop.png" alt="SwiftLoan desktop dashboard" width="625" /></a> | <a href="screenshots/dashboard-mobile.png"><img src="screenshots/dashboard-mobile.png" alt="SwiftLoan mobile dashboard" width="180" /></a> |

## Architecture and concept

```mermaid
flowchart LR
    R["Recruiter / demo user"] --> UI["Responsive dashboard<br/>HTML + Tailwind CSS + JavaScript"]
    UI -->|GET fixtures and summary| API["Vercel Functions<br/>Node.js API"]
    UI -->|POST fictional purpose only| API
    API --> VALID["Input validation + fixture generator"]
    VALID --> DATA[("Fictional sample cases<br/>no persistent database")]
    DATA -->|JSON response| UI
    UI --> CHART["Chart.js portfolio analytics"]
    UI --> REV["Session-only review workflow"]
```

1. The dashboard loads synthetic records from the backend.
2. The user selects a loan purpose to create a fictional review case.
3. The API validates the purpose and returns a predefined sample with a unique ID.
4. Dashboard cards, application queue and analytics update in the browser. Status changes demonstrate the workflow locally.
5. No real loan decision, predictive model, financial transaction or applicant-data storage takes place.

## Tech stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| Frontend | HTML5, CSS, vanilla JavaScript | Dashboard and interactions |
| UI | Tailwind CSS, Phosphor Icons, Plus Jakarta Sans | Responsive layout and visual design |
| Visualization | Chart.js | Portfolio charts |
| Backend | Node.js, Vercel Functions | JSON API, validation, synthetic cases |
| Hosting | Vercel Hobby | Public HTTPS deployment |
| Data | Fictional fixtures, browser session state | No persistent database |

## Run locally

```bash
git clone https://github.com/SneakySamurai05/loan-approval-app.git
cd loan-approval-app
npm start
```

Open http://localhost:3000. Node.js 22+ is recommended. Externally hosted visual assets require network access.

### API endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/demo?action=health` | Health status |
| GET | `/api/demo?action=fixtures` | Sample applications |
| GET | `/api/demo?action=summary` | Demo review explanation |
| POST | `/api/demo?action=scenario` | Create a sample case from an allowed purpose |

The POST endpoint accepts only a supported loan purpose and rejects additional fields.

## Tests and limitations

- Live desktop and mobile workflows verified: sample loading and sample creation.
- Backend health, input validation and rejection of unsupported requests verified.
- This is a portfolio demonstration, not a regulated lending service. All cases are fictional; no real decisions, personal data collection or permanent database.
- `mobile_first_loan_app.html` is the earlier UI prototype retained for reference; the deployed version uses `public/index.html`.
