const rawText = $input.first().json.text || $input.first().json.output || "";
const cleanJson = rawText.replace(/```json|```/gi, "").trim();

let parsed;
try {
  parsed = JSON.parse(cleanJson);
} catch (err) {
  const match = cleanJson.match(/\{[\s\S]*\}/);
  if (!match) {
    throw new Error("Could not parse valid JSON from Gemini output: " + cleanJson);
  }
  parsed = JSON.parse(match[0]);
}

const eventTitle = (parsed.event_title || "Interview").trim();
const titleParts = eventTitle.split(" - ");
const summaryText = String(parsed.summary || "").trim();
const roleMatch = summaryText.match(/for\s+(.*?)\s+role/i);

const company =
  (parsed.company && String(parsed.company).trim()) ||
  (titleParts.length > 1 ? titleParts.slice(1).join(" - ").trim() : "Not specified");

const role =
  (parsed.role && String(parsed.role).trim()) ||
  (roleMatch ? roleMatch[1].trim() : "Not specified");

// --- Default Time Fallback Logic (Asia/Dhaka +06:00) ---
const TIMEZONE_OFFSET = "+06:00";

function formatOffsetISO(dateObj, offset = TIMEZONE_OFFSET) {
  const localTime = new Date(dateObj.getTime() + 6 * 60 * 60 * 1000);
  const yyyy = localTime.getUTCFullYear();
  const mm = String(localTime.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(localTime.getUTCDate()).padStart(2, "0");
  const hh = String(localTime.getUTCHours()).padStart(2, "0");
  const min = String(localTime.getUTCMinutes()).padStart(2, "0");
  const ss = String(localTime.getUTCSeconds()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}T${hh}:${min}:${ss}${offset}`;
}

const rawStart = String(parsed.start_time || "").trim();
const rawEnd = String(parsed.end_time || "").trim();

const isInvalidOrMissing = (val) =>
  !val ||
  ["not specified", "n/a", "na", "tbd", "none", "null", "undefined"].includes(val.toLowerCase()) ||
  Number.isNaN(new Date(val).getTime());

let startDateObj;
let isTimeDefaulted = false;

if (isInvalidOrMissing(rawStart)) {
  // Default: tomorrow at 06:00 AM (+06:00)
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
  const dhakaTomorrow = new Date(tomorrow.getTime() + 6 * 60 * 60 * 1000);
  const yyyy = dhakaTomorrow.getUTCFullYear();
  const mm = String(dhakaTomorrow.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(dhakaTomorrow.getUTCDate()).padStart(2, "0");
  startDateObj = new Date(`${yyyy}-${mm}-${dd}T06:00:00${TIMEZONE_OFFSET}`);
  isTimeDefaulted = true;
} else {
  startDateObj = new Date(rawStart);
}

let endDateObj;
if (!isInvalidOrMissing(rawEnd) && new Date(rawEnd) > startDateObj) {
  endDateObj = new Date(rawEnd);
} else {
  // Default duration: 30 minutes after start time
  endDateObj = new Date(startDateObj.getTime() + 30 * 60 * 1000);
}

const finalStartTime = formatOffsetISO(startDateObj);
const finalEndTime = formatOffsetISO(endDateObj);
const finalEventTitle = isTimeDefaulted ? `[Time TBD] ${eventTitle}` : eventTitle;

return [
  {
    json: {
      ...parsed,
      company,
      role,
      event_title: finalEventTitle,
      start_time: finalStartTime,
      end_time: finalEndTime,
      is_time_defaulted: isTimeDefaulted,
      summary: summaryText
    }
  }
];