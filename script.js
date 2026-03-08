// ── Data ──────────────────────────────────────────────
let tasks = [
  {
    id: 1,
    text: "Build an awesome portfolio project",
    done: false,
    priority: "high",
  },
  { id: 2, text: "Set up my Fiverr profile", done: true, priority: "high" },
  {
    id: 3,
    text: "Practice JavaScript for 1 hour",
    done: false,
    priority: "medium",
  },
];

let filter = "all";
let nextId = 4;

// ── Actions ───────────────────────────────────────────
function addTask() {
  const input = document.getElementById("task-input");
  const text = input.value.trim();
  if (!text) {
    input.focus();
    return;
  }

  tasks.push({ id: nextId++, text, done: false, priority: "medium" });
  input.value = "";
  input.focus();
  render();
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) task.done = !task.done;
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  render();
}

function changePriority(id, value) {
  const task = tasks.find((t) => t.id === id);
  if (task) task.priority = value;
  render();
}

function setFilter(f, btn) {
  filter = f;
  document
    .querySelectorAll(".filter-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  render();
}

function clearCompleted() {
  tasks = tasks.filter((t) => !t.done);
  render();
}

// ── Helpers ───────────────────────────────────────────
function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ── Render ────────────────────────────────────────────
function render() {
  const list = document.getElementById("task-list");

  const filtered = tasks.filter((t) =>
    filter === "all" ? true : filter === "active" ? !t.done : t.done,
  );

  // Update stats
  document.getElementById("total-count").textContent = tasks.length;
  document.getElementById("pending-count").textContent = tasks.filter(
    (t) => !t.done,
  ).length;
  document.getElementById("done-count").textContent = tasks.filter(
    (t) => t.done,
  ).length;

  const left = tasks.filter((t) => !t.done).length;
  document.getElementById("left-count").textContent =
    `${left} task${left !== 1 ? "s" : ""} remaining`;

  // Empty state
  if (filtered.length === 0) {
    list.innerHTML = `
      <div class="empty">
        <div class="empty-icon">${filter === "done" ? "🎉" : "✨"}</div>
        <div class="empty-text">${filter === "done" ? "No completed tasks yet." : "Nothing here — add a task above!"}</div>
      </div>`;
    return;
  }

  // Task items
  list.innerHTML = filtered
    .map(
      (t) => `
    <div class="task-item ${t.done ? "done" : ""}">
      <label class="check-wrap">
        <input type="checkbox" ${t.done ? "checked" : ""} onchange="toggleTask(${t.id})" />
        <div class="check-box">${t.done ? "✓" : ""}</div>
      </label>
      <div class="priority-dot ${t.priority}"></div>
      <span class="task-text">${escapeHtml(t.text)}</span>
      <select class="priority-select" onchange="changePriority(${t.id}, this.value)">
        <option value="high"   ${t.priority === "high" ? "selected" : ""}>🔴 High</option>
        <option value="medium" ${t.priority === "medium" ? "selected" : ""}>🟡 Mid</option>
        <option value="low"    ${t.priority === "low" ? "selected" : ""}>🔵 Low</option>
      </select>
      <button class="delete-btn" onclick="deleteTask(${t.id})" title="Delete">✕</button>
    </div>
  `,
    )
    .join("");
}

// ── Event Listeners ───────────────────────────────────
document.getElementById("task-input").addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});

// ── Init ──────────────────────────────────────────────
render();
