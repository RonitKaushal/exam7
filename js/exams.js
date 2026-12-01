const EXAMS = [
  {
    code: "CS722",
    name: "Compiler Design",
    shortName: "Compiler Design",
    date: "2026-12-02",
    day: "Wednesday",
    time: "10:00 AM – 01:00 PM",
  },
  {
    code: "CS725",
    name: "Advanced Embedded System",
    shortName: "Advanced Embedded System",
    date: "2026-12-04",
    day: "Friday",
    time: "10:00 AM – 01:00 PM",
  },
  {
    code: "PRM701",
    name: "Project Management",
    shortName: "Project Management",
    date: "2026-12-08",
    day: "Tuesday",
    time: "10:00 AM – 01:00 PM",
  },
  {
    code: "EBD601",
    name: "Management — II (Entrepreneurship and Business Development)",
    shortName: "Management — II (EBD)",
    date: "2026-12-10",
    day: "Thursday",
    time: "10:00 AM – 01:00 PM",
  },
  {
    code: "CS727",
    name: "Cloud Computing",
    shortName: "Cloud Computing",
    date: "2026-12-12",
    day: "Saturday",
    time: "10:00 AM – 01:00 PM",
  },
];

const EXAM_START_HOUR = 10;

function examDateTime(dateStr) {
  return new Date(`${dateStr}T${String(EXAM_START_HOUR).padStart(2, "0")}:00:00`);
}

function formatDisplayDate(dateStr) {
  const d = new Date(`${dateStr}T12:00:00`);
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getNow() {
  return new Date();
}

function getExamStatus(exam, now = getNow()) {
  const start = examDateTime(exam.date);
  const end = new Date(start);
  end.setHours(13, 0, 0, 0);

  if (now >= end) return "past";
  if (now >= start) return "live";
  return "upcoming";
}

function getNextExam(now = getNow()) {
  return EXAMS.find((exam) => getExamStatus(exam, now) !== "past") || null;
}

function pad(n) {
  return String(Math.max(0, n)).padStart(2, "0");
}

function updateCountdown() {
  const now = getNow();
  const next = getNextExam(now);
  const card = document.getElementById("next-exam");
  const label = document.getElementById("next-label");
  const code = document.getElementById("next-code");
  const name = document.getElementById("next-name");
  const dateEl = document.getElementById("next-date");

  if (!card || !label || !code || !name || !dateEl) return;

  if (!next) {
    card.classList.add("done");
    label.textContent = "All exams complete";
    code.textContent = "DONE";
    name.textContent = "Semester VII SEE finished";
    dateEl.textContent = "Good luck with results";
    ["cd-days", "cd-hours", "cd-mins", "cd-secs"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = "00";
    });
    return;
  }

  const status = getExamStatus(next, now);
  const target =
    status === "live"
      ? (() => {
          const end = examDateTime(next.date);
          end.setHours(13, 0, 0, 0);
          return end;
        })()
      : examDateTime(next.date);

  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);

  document.getElementById("cd-days").textContent = pad(days);
  document.getElementById("cd-hours").textContent = pad(hours);
  document.getElementById("cd-mins").textContent = pad(mins);
  document.getElementById("cd-secs").textContent = pad(secs);

  label.textContent =
    status === "live" ? "Exam in progress · ends in" : "Next exam · starts in";
  code.textContent = next.code;
  name.textContent =
    name.hasAttribute("data-short") && next.shortName ? next.shortName : next.name;
  dateEl.textContent = `${formatDisplayDate(next.date)} · ${next.day} · ${next.time}`;
}
