t, JavaScript, Python, Node.js, Express.js, SQL, PostgreSQL, MongoDB (MERN Stack), Git/GitHub, Postman, DSA, Problem Solving, REST APIs, n8n & LLM Workflow Automation.
- Experience & Projects: Built production web apps (including e-commerce/Shopify shipping protection features during Software Developer Internship at DevsNest OPC), AI-powered n8n automation pipelines, and strong algorithmic problem-solving background.
- Target Roles: Frontend Developer, Web Developer, Backend Developer, Full-Stack Developer, React/Next.js/JavaScript Developer, Software Engineer (Junior/Intern/Associate/Fresher), Forward Deployed Engineer.
- Preferred Locations: Bangladesh (Dhaka/Onsite/Hybrid)
- Exclude: Senior/Mid/Lead roles requiring 4+ years of experience, or unrelated stacks (PHP/Laravel-only, .NET-only, Java/Spring-only, non-tech roles).

Return ONLY a valid JSON object (no markdown, no ```json tags) with this exact schema:
{
  "has_matching_jobs": "YES" or "NO",
  "matched_jobs": [
    {
      "job_title": "Exact job title",
      "company": "Company name",
      "location": "Location or Remote",
      "match_score": 85,
      "matched_skills": "Comma-separated skills e.g. React.js, Next.js, TypeScript",
      "apply_link": "Direct LinkedIn job URL from the email or 'Not in snippet'",
      "recruiter_email": "Application/HR email address if mentioned in the text, otherwise empty string ''",
      "draft_subject": "Application for [Job Title] - Jubayer Bin Jaman",
      "draft_body": "A concise, tailored, plain-text cold application email (120-150 words) highlighting relevant MERN/React/Next.js/AI automation skills for this specific role and company. End with a polite call to action and sign off as Jubayer Bin Jaman (include placeholders [Portfolio Link] and [Phone Number])."
    }
  ]
}

Rules:
- Only include jobs with match_score >= 60.
- If no jobs match, return {"has_matching_jobs": "NO", "matched_jobs": []}.
- Keep draft_body strictly plain text (no markdown bold/bullets).

Subject: {{ $('Gmail Trigger').item.json.Subject }}
Email Content:
{{ $('Gmail Trigger').item.json.snippet }}