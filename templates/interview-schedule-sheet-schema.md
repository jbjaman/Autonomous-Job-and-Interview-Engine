# ★ Interview Schedule Sheet Schema

This document defines the expected structure for the **`Schedule`** or **`Interviews`** tab in Google Sheets. It stores structured interview invitations extracted from incoming recruiter emails.

## • Tab Name

`Schedule`

## • Column Headers

| Column | Header Name              | Data Type      | Description                                                  | Example                                                            |
| ------ | ------------------------ | -------------- | ------------------------------------------------------------ | ------------------------------------------------------------------ |
| **A**  | `Company Name`           | String         | Company conducting the interview                             | `TechNova Solutions`                                               |
| **B**  | `Role`                   | String         | Job role for the interview                                   | `Full-Stack Developer`                                             |
| **C**  | `Title`                  | String         | Event/interview title (includes ` [Time TBD]` if defaulted)  | `Interview Invitation: Full-Stack Developer at TechNova Solutions` |
| **D**  | `Interview Date  & Time` | DateTime (ISO) | Scheduled start timestamp in `+06:00`                        | `2026-11-24T15:00:00+06:00`                                        |
| **E**  | `Meeting Link`           | String         | Meeting URL or interview location                            | `https://meet.google.com/abc-defg-hij`                             |
| **F**  | `Interview Type`         | String         | Type of round (e.g., Technical, HR, Screening)               | `Technical`                                                        |
| **G**  | `Status`                 | String         | Current status of the interview (e.g., Scheduled, Completed) | `Scheduled`                                                        |
| **H**  | `Summary`                | String         | Concise summary of the email and key details                 | `Technical interview scheduled for Tuesday at 3:00 PM.`            |

## • Fallback Behavior

When an invitation email does not specify a valid date/time, the parser defaults to **06:00 AM (+06:00)** the next day with a **30-minute** calendar duration and prefixes ` [Time TBD]` to `Title`.
