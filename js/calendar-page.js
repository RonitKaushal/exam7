function renderCalendar() {
  const grid = document.getElementById("calendar-grid");
  if (!grid) return;

  const now = getNow();
  const year = 2026;
  const month = 11;

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const examByDay = Object.fromEntries(
    EXAMS.map((e) => [Number(e.date.split("-")[2]), e])
  );

  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  let html = `<div class="cal-weekdays">${weekdays
    .map((d) => `<span>${d}</span>`)
    .join("")}</div><div class="cal-days">`;

  for (let i = 0; i < firstDay; i++) {
    html += `<div class="cal-day empty" aria-hidden="true"></div>`;
  }

  const todayDay =
    now.getFullYear() === year && now.getMonth() === month ? now.getDate() : null;

  for (let day = 1; day <= daysInMonth; day++) {
    const exam = examByDay[day];
    const classes = ["cal-day"];
    if (todayDay === day) classes.push("is-today");
    if (exam) {
      classes.push("is-exam");
      if (getExamStatus(exam, now) === "past") classes.push("is-past");
      if (getExamStatus(exam, now) === "live") classes.push("is-live");
    }

    const title = exam ? `${exam.code} · ${exam.name}` : "";
    const role = exam ? 'role="button" tabindex="0"' : "";
    html += `
      <div class="${classes.join(" ")}" ${title ? `title="${title}"` : ""} ${
      exam ? `data-code="${exam.code}" ${role}` : ""
    }>
        <span class="cal-num">${day}</span>
        ${
          exam
            ? `<span class="cal-code">${exam.code}</span><span class="cal-name">${exam.shortName || exam.name}</span>`
            : ""
        }
      </div>
    `;
  }

  const filled = firstDay + daysInMonth;
  const trailing = (7 - (filled % 7)) % 7;
  for (let i = 0; i < trailing; i++) {
    html += `<div class="cal-day empty" aria-hidden="true"></div>`;
  }

  html += "</div>";
  grid.innerHTML = html;
}

function renderExamPanel() {
  const root = document.getElementById("exam-panel");
  const summary = document.getElementById("side-summary");
  if (!root) return;

  const now = getNow();
  const next = getNextExam(now);
  const selected = root.dataset.selected || "";

  if (summary) {
    summary.textContent = `${EXAMS.length} papers · B.Tech IT Sem VII`;
  }

  root.innerHTML = EXAMS.map((exam) => {
    const status = getExamStatus(exam, now);
    const isNext = next && next.code === exam.code && status !== "past";
    const classes = ["exam-item"];
    if (status === "past") classes.push("past");
    if (isNext) classes.push("next");
    if (status === "live") classes.push("live");
    if (selected === exam.code) classes.push("is-active");

    let badge = "";
    if (status === "live") badge = '<span class="badge badge-next">Live</span>';
    else if (isNext) badge = '<span class="badge badge-next">Next</span>';
    else if (status === "past") badge = '<span class="badge badge-done">Done</span>';

    return `
      <article class="${classes.join(" ")}" data-code="${exam.code}" tabindex="0" role="button">
        <div class="exam-item-top">
          <code>${exam.code}</code>
          ${badge}
        </div>
        <h3>${exam.name}</h3>
        <dl class="exam-meta">
          <div><dt>Date</dt><dd>${formatDisplayDate(exam.date)}</dd></div>
          <div><dt>Day</dt><dd>${exam.day}</dd></div>
          <div><dt>Time</dt><dd>${exam.time}</dd></div>
          <div><dt>Shift</dt><dd>Shift 1</dd></div>
        </dl>
      </article>
    `;
  }).join("");
}

function setSelectedExam(code) {
  const panel = document.getElementById("exam-panel");
  const grid = document.getElementById("calendar-grid");
  if (!code) return;

  if (panel) panel.dataset.selected = code;

  panel?.querySelectorAll(".exam-item").forEach((el) => {
    el.classList.toggle("is-active", el.dataset.code === code);
  });

  grid?.querySelectorAll(".cal-day.is-exam").forEach((el) => {
    el.classList.toggle("is-selected", el.dataset.code === code);
  });

  const item = panel?.querySelector(`.exam-item[data-code="${code}"]`);
  item?.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function bindCalendarInteractions() {
  const grid = document.getElementById("calendar-grid");
  const panel = document.getElementById("exam-panel");

  grid?.addEventListener("click", (e) => {
    const day = e.target.closest(".cal-day.is-exam");
    if (!day) return;
    setSelectedExam(day.dataset.code);
  });

  grid?.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const day = e.target.closest(".cal-day.is-exam");
    if (!day) return;
    e.preventDefault();
    setSelectedExam(day.dataset.code);
  });

  panel?.addEventListener("click", (e) => {
    const item = e.target.closest(".exam-item");
    if (!item) return;
    setSelectedExam(item.dataset.code);
  });

  panel?.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const item = e.target.closest(".exam-item");
    if (!item) return;
    e.preventDefault();
    setSelectedExam(item.dataset.code);
  });
}

function refresh() {
  const selected = document.getElementById("exam-panel")?.dataset.selected || "";
  renderCalendar();
  renderExamPanel();
  if (selected) setSelectedExam(selected);
}

refresh();
bindCalendarInteractions();
setInterval(() => {
  const selected = document.getElementById("exam-panel")?.dataset.selected || "";
  renderExamPanel();
  if (selected) setSelectedExam(selected);
}, 1000);
setInterval(refresh, 60000);
