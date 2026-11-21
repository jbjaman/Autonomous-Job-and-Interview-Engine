# ★ Matched Jobs Sheet Schema

This document defines the expected structure for the **`Matched Jobs`** tab in Google Sheets. It logs AI-matched LinkedIn job postings, prevents duplicate entries, and tracks draft and application progress.

## • Tab Name

`Matched Jobs`

## • Column Headers

| Column | Header Name          | Data Type       | Description                                                | Example                                  |
| ------ | -------------------- | --------------- | ---------------------------------------------------------- | ---------------------------------------- |
| **A**  | `Date Added`         | Date / String   | Date when the job was logged into the sheet                | `2026-11-22`                             |
| **B**  | `Job Title`          | String          | Position title extracted from the job alert                | `Full-Stack Developer`                   |
| **C**  | `Company`            | String          | Hiring company name                                        | `TechNova Solutions`                     |
| **D**  | `Location`           | String          | Job location or remote indicator                           | `Remote`                                 |
| **E**  | `Match Score`        | Number / String | AI relevance score against target skills                   | `90%`                                    |
| **F**  | `Matched Skills`     | String          | Overlapping skills identified by Gemini                    | `React, Next.js, Node.js`                |
| **G**  | `Apply Link`         | URL             | Direct URL to the job posting                              | `https://www.linkedin.com/jobs/view/...` |
| **H**  | `Recruiter Email`    | String          | Recruiter or contact email address (if available)          | `hiring@technova.com`                    |
| **I**  | `Draft Status`       | String          | Gmail draft creation state (e.g., Draft Created)           | `Draft Created`                          |
| **J**  | `Application Status` | String          | Application progress state (e.g., Pending Review, Applied) | `Pending Review`                         |

## • Deduplication Logic

The workflow checks existing rows before appending new entries so duplicate job alerts are skipped cleanly.
