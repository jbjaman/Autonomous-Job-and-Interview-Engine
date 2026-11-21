# AI-Interview-Scheduler-n8n

# 🚀 Autonomous Job & Interview Engine

![n8n](https://img.shields.io/badge/Orchestration-n8n-EA4B71?style=for-the-badge&logo=n8n&logoColor=white)
![Google Gemini](https://img.shields.io/badge/AI%20Engine-Google%20Gemini-4285F4?style=for-the-badge&logo=google&logoColor=white)
![Google Workspace](https://img.shields.io/badge/Workspace-Gmail%20%7C%20Sheets%20%7C%20Calendar-34A853?style=for-the-badge&logo=google&logoColor=white)
![Discord](https://img.shields.io/badge/Job%20Alerts-Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white)
![Telegram](https://img.shields.io/badge/Interview%20Alerts-Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)

An end-to-end **event-driven AI career automation pipeline** that monitors incoming emails in real time, separates job alert digests from direct recruiter interview invitations, extracts structured data using **Google Gemini**, prevents duplicate entries, drafts personalized application emails, schedules calendar events, and dispatches instant alerts to **Discord** and **Telegram**.

---

## 🎯 Why I Built This (The Problem)

Job hunting as a software engineer involves high-volume, repetitive manual overhead that eats into actual coding and interview preparation time:

1. **Alert Fatigue & Noise:** Daily LinkedIn job alert emails bundle dozens of roles into a single digest, requiring manual filtering to find roles matching specific tech stacks (e.g., Full-Stack, React, Next.js, Node.js, AI Automation).
2. **Duplicate Tracking Overhead:** Without systematic deduplication, the same reposted roles get logged or reviewed multiple times across spreadsheets.
3. **Slow Application Turnaround:** Writing tailored outreach/cover emails from scratch for every matching role delays applications—where speed often determines visibility.
4. **Missed or Scattered Interview Invites:** Direct interview invitations arrive mixed with regular inbox traffic, requiring manual extraction of dates, times, and meeting links into a tracker and calendar.

---

## 💡 The Solution & Engineering Plan

Instead of building a brittle, single-purpose scraper, I designed a **unified, dual-branch autonomous workflow** built around four core engineering principles:

- **Single Entry Point, Smart Routing:** A single `Gmail Trigger` captures incoming emails and routes them dynamically—sending LinkedIn job digests down the **Job Discovery & Drafting Pipeline** and direct recruiter emails down the **Interview Orchestration Pipeline**.
- **Stateful Deduplication:** Before logging any job or creating an outreach draft, the system queries Google Sheets (`Matched Jobs`) to verify whether the `Job Title + Company` pair already exists—guaranteeing zero duplicate records or spam alerts.
- **Human-in-the-Loop Safety:** Rather than auto-sending cold applications blindly, the engine generates a tailored **Gmail Draft** for each matched role so every email gets a quick human sanity check before hitting _Send_.
- **Channel Separation by Urgency:** Routine job matches and draft notifications route to a dedicated **Discord** channel, while time-sensitive interview schedules route to **Telegram** alongside an automated **Google Calendar** invite.

---

## 🤖 Why AI Automation (Instead of Traditional Regex/Scripts)?

Traditional rule-based parsers (Regex/HTML selectors) break whenever LinkedIn updates its email template or when recruiters write unstructured interview invitations in varied formats. Integrating **Google Gemini** inside **n8n** solves this cleanly:

- **Semantic Role Matching:** Evaluates job titles, required skills, and context against my developer profile to assign a `Match Score` rather than relying on rigid keyword matching.
- **Unstructured-to-Structured Extraction:** Parses messy email bodies—both multi-job digests and free-form recruiter emails—into clean, deterministic JSON schemas validated by custom JavaScript nodes.
- **Context-Aware Email Drafting:** Generates personalized outreach drafts tailored to the specific role and matched skills automatically.

---

## 🏗️ System Architecture

![Full Workflow Architecture](docs/full-workflow-architecture.png)

### How Data Flows Through the Two Pipelines:

```mermaid
flowchart TD
    A[📩 Gmail Trigger] --> B{LinkedIn Job Alert?}

    %% Branch 1: Job Pipeline
    B -- True --> C[🧠 Gemini: LinkedIn Job Matcher]
    C --> D[⚙️ JS: Parse Matched Jobs]
    D --> E{Valid Matches?}
    E -- True --> F[📊 Google Sheets: Lookup Existing]
    F --> G{Is New Job?}
    G -- True --> H[📝 Google Sheets: Log New Job]
    H --> I[✉️ Gmail: Create Tailored Draft]
    I --> J[💬 Discord: Send Job & Draft Alert]

    %% Branch 2: Interview Pipeline
    B -- False --> K[🧠 Gemini: Basic LLM Chain]
    K --> L[⚙️ JS: Parse Interviews]
    L --> M{Is New Interview?}
    M -- True --> N[📅 Google Sheets: Log Schedule]
    N --> O[🗓️ Google Calendar: Create Event]
    O --> P[📲 Telegram: Send Instant Alert]
```

### 1️⃣ Branch A: Autonomous Job Discovery & Application Drafting

1. **Trigger & Routing:** Detects forwarded LinkedIn job alert emails (`jobalerts-noreply@linkedin.com`).
2. **AI Evaluation (`LinkedIn Job Matcher`):** Uses Google Gemini to extract individual jobs from the digest, score skill alignment, and draft a custom outreach email.
3. **Deterministic Parsing (`Matched Jobs` JS Node):** Sanitizes the LLM output into structured JSON items and filters out low-relevance roles.
4. **Deduplication (`Matched?` + `Is New Job?`):** Checks existing Google Sheets records so previously seen jobs are skipped cleanly.
5. **Action & Notification:** Appends new roles to `Matched Jobs`, saves a ready-to-review draft in **Gmail Drafts**, and sends a formatted alert card to **Discord**.

### 2️⃣ Branch B: Autonomous Interview Detection & Scheduling

1. **Contextual Analysis (`Basic LLM Chain`):** Evaluates non-alert emails using Gemini to detect interview invitations, assessments, or recruiter follow-ups.
2. **Data Extraction (`Interviews` JS Node):** Extracts company name, role, interview date/time, and meeting link into standardized ISO timestamps.
3. **Scheduling & Alerting:** Logs the interview in the `Schedule` sheet, creates a **Google Calendar** event automatically, and dispatches an instant **Telegram** notification.

---

## 📈 Real-World Impact

- **Time Saved:** Reduced daily job triage, tracking, and initial outreach drafting from **~45–60 minutes/day to under 5 minutes** of reviewing pre-written Gmail drafts.
- **Zero Missed Follow-Ups:** Every matched opportunity is tracked in one source of truth with zero duplicate entries, and every interview invite hits Google Calendar automatically.
- **Resilient Execution:** Built-in LLM retry policies and deterministic JavaScript validation ensure reliable background execution without manual intervention.

---

## 📂 Repository Structure

```text
autonomous-job-and-interview-engine/
├── workflow/
│   └── autonomous-job-interview-engine.json   # Sanitized n8n workflow export
├── prompts/
│   ├── linkedin-job-matcher-prompt.md         # System & user prompts for job scoring & drafting
│   └── interview-extractor-prompt.md          # Prompt for extracting interview metadata
├── scripts/
│   ├── parse-matched-jobs.js                  # JS parser & normalizer for job digests
│   └── parse-interviews.js                    # JS parser & timestamp formatter for interviews
├── templates/
│   ├── matched-jobs-sheet-schema.md           # Google Sheets column schema (Jobs tab)
│   └── interview-schedule-sheet-schema.md     # Google Sheets column schema (Schedule tab)
├── docs/
│   ├── full-workflow-architecture.png         # End-to-end n8n canvas screenshot
│   ├── discord-job-alert-preview.png          # Discord notification preview
│   └── telegram-interview-alert-preview.png   # Telegram notification preview
├── .gitignore
└── README.md
```

---

## 🛠️ Setup & Installation

1. **Import Workflow:** Download `workflow/autonomous-job-interview-engine.json` and import it into your self-hosted or cloud **n8n** instance.
2. **Configure Credentials:** Connect your **Gmail**, **Google Gemini (PaLM/Vertex)**, **Google Sheets**, **Google Calendar**, **Discord Webhook**, and **Telegram Bot** credentials inside n8n.
3. **Prepare Google Sheets:** Create a spreadsheet with two tabs matching the schemas inside `templates/`.
4. **Customize Prompts:** Update `prompts/linkedin-job-matcher-prompt.md` with your own tech stack, portfolio links, and preferred roles.
5. **Activate:** Run a test execution and toggle the workflow to **Active**.
