const rawText = $input.first().json.text || $input.first().json.output || "";
const cleanJson = rawText.replace(/```json|```/gi, "").trim();

let parsed;
try {
  parsed = JSON.parse(cleanJson);
} catch (err) {
  const match = cleanJson.match(/\{[\s\S]*\}/);
  if (!match) {
    return [{ json: { has_matching_jobs: "NO" } }];
  }
  parsed = JSON.parse(match[0]);
}

const jobs = Array.isArray(parsed.matched_jobs) ? parsed.matched_jobs : [];

if (parsed.has_matching_jobs !== "YES" || jobs.length === 0) {
  return [{ json: { has_matching_jobs: "NO" } }];
}

const today = new Date().toISOString().split("T")[0];

return jobs.map((job) => ({
  json: {
    has_matching_jobs: "YES",
    date_added: today,
    job_title: job.job_title || "Not specified",
    company: job.company || "Not specified",
    location: job.location || "Not specified",
    match_score: job.match_score || 75,
    matched_skills: Array.isArray(job.matched_skills)
      ? job.matched_skills.join(", ")
      : (job.matched_skills || ""),
    apply_link: job.apply_link || "Not in snippet",
    recruiter_email: (job.recruiter_email || "").trim(),
    draft_status: job.recruiter_email ? "Draft Created" : "No Email Found",
    draft_subject: job.draft_subject || `Application for ${job.job_title || "Role"} - Jubayer Bin Jaman`,
    draft_body: job.draft_body || ""
  }
}));