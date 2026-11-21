const rawInput = $input.item.json.text \vert{}\vert{}$input.item.json.response || $input.item.json.output \vert{}\vert{}$input.item.json;

let parsed = {};

if (typeof rawInput === "string") {
  // Remove accidental markdown fences if present
  const cleaned = rawInput
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  parsed = JSON.parse(cleaned);
} else {
  parsed = rawInput;
}

const isInterview = String(parsed.is_interview || "NO").toUpperCase() === "YES" ? "YES" : "NO";
const eventTitle = (parsed.event_title || "Interview").trim();

// Fallback extraction for company & role if not explicitly provided
const titleParts = eventTitle.split(" - ");
const company =
  (parsed.company && String(parsed.company).trim()) ||
  (titleParts.length > 1 ? titleParts.slice(1).join(" - ").trim() : "Not specified");

const summaryText = String(parsed.summary || "").trim();
const roleMatch = summaryText.match(/for\s+(.*?)\s+role/i);
const role =
  (parsed.role && String(parsed.role).trim()) ||
  (roleMatch ? roleMatch[1].trim() : "Not specified");

return {
  json: {
    is_interview: isInterview,
    company,
    role,
    event_title: eventTitle,
    interview_type: (parsed.interview_type || "Online").trim(),
    start_time: parsed.start_time || "",
    end_time: parsed.end_time || "",
    location_or_link: (parsed.location_or_link || "Not specified").trim(),
    summary: summaryText
  }
};