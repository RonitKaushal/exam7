const CLASS_NOTES = [
  {
    code: "CS722",
    name: "Compiler Design",
    files: [
      { title: "Unit 1 — Introduction to Compiler", file: "notes/compiler-design/units/Unit-1 - Introduction to Compiler.pdf" },
      { title: "Unit 2 — Lexical Analyzer", file: "notes/compiler-design/units/Unit-2 - Lexical Analyzer.pdf" },
      { title: "Unit 3 — Parsing Theory (Part 1)", file: "notes/compiler-design/units/Unit-3 - Parsing Theory - Part-1.pdf" },
      { title: "Unit 3 — Parsing Theory (Part 2)", file: "notes/compiler-design/units/Unit-3 - Parsing Theory - Part-2.pdf" },
      { title: "Unit 3 — Parsing Theory (Merged)", file: "notes/compiler-design/units/Unit-3 - Parsing Theory (Merged).pdf" },
      { title: "Unit 4 — Error Recovery", file: "notes/compiler-design/units/Unit-4 - Error Recovery.pdf" },
      { title: "Unit 5 — Intermediate Code Generation", file: "notes/compiler-design/units/Unit-5 - Intermediate Code Generation.pdf" },
      { title: "Unit 6 — Run Time Memory Management", file: "notes/compiler-design/units/Unit-6 - Run Time Memory Management.pdf" },
      { title: "Unit 7 — Code Optimization", file: "notes/compiler-design/units/Unit-7 - Code Optimization.pdf" },
      { title: "Unit 8 — Code Generation", file: "notes/compiler-design/units/Unit-8 - Code Generation.pdf" },
    ],
  },
  {
    code: "PRM701",
    name: "Project Management",
    files: [
      { title: "Project", file: "notes/project-management/Project.pdf" },
      { title: "Project Life Cycle", file: "notes/project-management/Project life cycle.pdf" },
      { title: "Difference between Project and Programme", file: "notes/project-management/Difference between Project and Programme.pdf" },
      { title: "Waterfall Method of Project Management", file: "notes/project-management/Waterfall Method of Project Management.pdf" },
      { title: "Agile — Sprint Planning", file: "notes/project-management/Agile projects commonly use Sprint Planning.pdf" },
      { title: "Different Types of Cost in Project Management", file: "notes/project-management/Different Types of Cost in Project Management.pdf" },
      { title: "Exploring Opportunities in PM", file: "notes/project-management/Exploring opportinities in PM.pdf" },
      { title: "Unit II", file: "notes/project-management/Unit- II.pdf" },
      { title: "Assignment Title", file: "notes/project-management/Assignment Title.pdf" },
    ],
  },
  {
    code: "EBD601",
    name: "Management — II (EBD)",
    files: [
      { title: "Introduction to Entrepreneurship", file: "notes/ebd601/class/Introduction to Entrepreneurship (1).pdf" },
      { title: "Unit 1 — Part 1", file: "notes/ebd601/class/Unit-1 part 1.pdf" },
      { title: "Process of Entrepreneurship", file: "notes/ebd601/class/Process of entrpreenurship.pdf" },
      { title: "Unit 2 — Entrepreneurship Support System", file: "notes/ebd601/class/Unit 2 ENTREPRENEURSHIP SUPPORT SYSTEM.pdf" },
      { title: "Factors", file: "notes/ebd601/class/factors.pdf" },
      { title: "Venture", file: "notes/ebd601/class/venture 2.pdf" },
      { title: "Capital Budgeting", file: "notes/ebd601/class/Capital-Budgeting (1).pdf" },
      { title: "Payback", file: "notes/ebd601/class/pay back.pdf" },
      { title: "Average Rate of Return", file: "notes/ebd601/class/calculating_average_rate_of_return.pdf" },
      { title: "IPR", file: "notes/ebd601/class/IPR.pdf" },
      { title: "T-Hub", file: "notes/ebd601/class/T HUB.pdf" },
      { title: "EBD601 Notes", file: "notes/ebd601/class/EBD601 (1).pdf" },
      { title: "EBD601 Notes (alt)", file: "notes/ebd601/class/EBD601 (1) (1).pdf" },
      { title: "ING", file: "notes/ebd601/class/ing.pdf" },
    ],
  },
  {
    code: "CS725",
    name: "Advanced Embedded System",
    files: [],
  },
  {
    code: "CS727",
    name: "Cloud Computing",
    files: [],
  },
];

const TEACHER_NOTES = [
  {
    code: "CS722",
    name: "Compiler Design",
    files: [
      { title: "Compiler Design Handbook", file: "notes/compiler-design/handbooks/Compiler Design Handbook.pdf" },
      { title: "Compiler Design — All Units Notes", file: "notes/compiler-design/handbooks/Compiler Design - All Units Notes.pdf" },
    ],
  },
  {
    code: "EBD601",
    name: "Management — II (EBD)",
    files: [
      { title: "IMP Questions", file: "notes/ebd601/imp/IMP Questions.pdf" },
      { title: "IMP Questions 2", file: "notes/ebd601/imp/IMP Questions 2.pdf" },
    ],
  },
  {
    code: "PRM701",
    name: "Project Management",
    files: [],
  },
  {
    code: "CS725",
    name: "Advanced Embedded System",
    files: [],
  },
  {
    code: "CS727",
    name: "Cloud Computing",
    files: [],
  },
];

function renderNotesPage(groups) {
  const root = document.getElementById("notes-root");
  if (!root) return;

  const total = groups.reduce((n, g) => n + g.files.length, 0);
  const countEl = document.getElementById("notes-count");
  if (countEl) countEl.textContent = `${total} files`;

  root.innerHTML = groups
    .map((group) => {
      const list =
        group.files.length === 0
          ? `<p class="notes-empty">No notes added yet for this subject.</p>`
          : `<ul class="notes-list">${group.files
              .map(
                (f) => `
            <li>
              <a class="note-link" href="${encodeURI(f.file)}" target="_blank" rel="noopener">
                <span class="note-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h6"/></svg>
                </span>
                <span class="note-text">
                  <strong>${f.title}</strong>
                  <span>Open PDF</span>
                </span>
                <span class="note-arrow" aria-hidden="true">→</span>
              </a>
            </li>`
              )
              .join("")}</ul>`;

      return `
        <section class="notes-group">
          <header class="notes-group-head">
            <code>${group.code}</code>
            <h2>${group.name}</h2>
            <span class="notes-group-count">${group.files.length} file${group.files.length === 1 ? "" : "s"}</span>
          </header>
          ${list}
        </section>`;
    })
    .join("");
}
