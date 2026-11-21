# ★ Autonomous Job & Interview Engine

![n8n](https://img.shields.io/badge/Orchestration-n8n-EA4B71?style=flat&logo=n8n&logoColor=white)
![Google Gemini](https://img.shields.io/badge/AI%20Engine-Google%20Gemini-4285F4?style=flat&logo=google&logoColor=white)
![Google Workspace](https://img.shields.io/badge/Workspace-Gmail%20%7C%20Sheets%20%7C%20Calendar-34A853?style=flat&logo=google&logoColor=white)
![Discord](https://img.shields.io/badge/Job%20Alerts-Discord-5865F2?style=flat&logo=discord&logoColor=white)
![Telegram](https://img.shields.io/badge/Interview%20Alerts-Telegram-26A5E4?style=flat&logo=telegram&logoColor=white)

An event-driven **n8n + Google Gemini** automation pipeline that separates LinkedIn job alerts from direct recruiter emails; logging matched roles, drafting personalized applications, scheduling interviews, and sending instant alerts to **Discord** and **Telegram**.

## » Everyday Challenges in Job Hunting

- **Time-Consuming Screening:** Sifting through daily job alert emails to spot relevant openings takes valuable hours away from technical work and preparation.
- **Slower Application Turnaround:** Drafting tailored outreach or cover emails from scratch for each role delays applications and can cost timely opportunities.
- **Risk of Missed Interviews:** Interview schedules, time slots, and meeting links can easily get buried in busy inboxes or missed without prompt calendar entries.
- **Fragmented Tracking:** Managing application status, draft progress, and interview schedules manually across separate places creates unnecessary friction.

## » How This Workflow Solves It

- **More Time for Core Work:** Filters incoming job alerts automatically and surfaces matching roles, freeing up time for coding and interview preparation.
- **Faster, Review-Ready Outreach:** Generates tailored application drafts for relevant roles so they only need a quick review and final send.
- **Reliable Interview Scheduling:** Captures interview details from emails, adds events to the calendar automatically, and sends timely notifications.
- **Centralized & Organized Updates:** Logs job matches and interview schedules cleanly in sheets while pushing real-time alerts to chat channels.

## » System Architecture

![Full Workflow Architecture](docs/full-workflow-architecture.png)

```mermaid
flowchart TD
    A[Gmail Trigger] --> B{LinkedIn Job Alert?}

    B -- Yes --> C[Gemini: Job Matcher] --> D[JS: Parse Jobs] --> E{New Job?}
    E -- Yes --> F[Sheets: Log Job] --> G[Gmail: Create Draft] --> H[Discord: Job Alert]

    B -- No --> I[Gemini: Interview Extractor] --> J[JS: Parse Schedule] --> K{New Interview?}
    K -- Yes --> L[Sheets: Log Schedule] --> M[Calendar: Create Event] --> N[Telegram: Instant Alert]
```

### › Pipeline Breakdown

- **Branch A (Job Discovery):** Parses LinkedIn job alerts ➔ scores skill fit via Gemini ➔ deduplicates in `Matched Jobs` sheet ➔ creates Gmail draft ➔ alerts **Discord**.
- **Branch B (Interview Scheduling):** Detects interview emails ➔ extracts date, time, and meeting link (with `06:00 AM` `[Time TBD]` fallback if unscheduled) ➔ logs in `Schedule` sheet ➔ creates **Google Calendar** event ➔ alerts **Telegram**.

---

## » Impact

- **Time Saved:** Cut daily job triage and initial outreach drafting from **~45–60 mins to under 5 mins**.
- **Zero Missed Invites:** Every interview automatically syncs to Google Calendar and Telegram.

---

## » Repository Structure

```text
autonomous-job-and-interview-engine/
├── workflow/
│   └── autonomous-job-interview-engine.json   # Sanitized n8n workflow export
├── prompts/
│   ├── linkedin-job-matcher-prompt.md         # Prompts for job scoring & email drafting
│   └── interview-extractor-prompt.md          # Prompt for interview metadata extraction
├── scripts/
│   ├── parse-matched-jobs.js                  # JS parser & normalizer for job digests
│   └── parse-interviews.js                    # JS parser & ISO time fallback for interviews
├── templates/
│   ├── matched-jobs-sheet-schema.md           # Google Sheets schema (Matched Jobs tab)
│   └── interview-schedule-sheet-schema.md     # Google Sheets schema (Schedule tab)
├── docs/
│   ├── full-workflow-architecture.png         # Full n8n canvas screenshot
│   ├── discord-job-alert-preview.png          # Discord alert preview
│   └── telegram-interview-alert-preview.png   # Telegram alert preview
├── .gitignore
└── README.md
```

## » Quick Setup

1. **Import Workflow:** Import `workflow/autonomous-job-interview-engine.json` into your **n8n** instance.
2. **Connect Credentials:** Link **Gmail**, **Google Gemini**, **Google Sheets**, **Google Calendar**, **Discord**, and **Telegram** in n8n.
3. **Create Sheets:** Set up a Google Sheet with `Matched Jobs` and `Schedule` tabs using the column headers in `templates/`.
4. **Customize Prompts:** Edit `prompts/linkedin-job-matcher-prompt.md` with your tech stack and portfolio details.
5. **Activate:** Run a test email and switch the workflow to **Active**.
