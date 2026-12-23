const API_URL = "/api/tasks";
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

async function loadTasks() {
  const res = await fetch(API_URL);
  const tasks = await res.json();
  renderTasks(tasks);
}

function renderTasks(tasks) {
  taskList.innerHTML = "";
  taskCount.textContent = `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`;

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = "task-item";

    li.innerHTML = `
      <div class="task-left">
        <input type="checkbox" ${task.completed ? "checked" : ""}>
        <span class="task-title ${task.completed ? "done" : ""}">${task.title}</span>
      </div>
      <div class="task-actions">
        <button class="btn-small btn-edit">Edit</button>
        <button class="btn-small btn-delete">Delete</button>
      </div>
    `;

    // Toggle completed status (UPDATE)
    li.querySelector("input").addEventListener("change", async (e) => {
      await fetch(`${API_URL}/${task.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: task.title, completed: e.target.checked })
      });
      loadTasks();
    });

    // Edit task title (UPDATE)
    li.querySelector(".btn-edit").addEventListener("click", async () => {
      const newTitle = prompt("Edit task:", task.title);
      if (newTitle && newTitle.trim()) {
        await fetch(`${API_URL}/${task.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title: newTitle.trim(), completed: task.completed })
        });
        loadTasks();
      }
    });

    // Delete task (DELETE)
    li.querySelector(".btn-delete").addEventListener("click", async () => {
      await fetch(`${API_URL}/${task.id}`, { method: "DELETE" });
      loadTasks();
    });

    taskList.appendChild(li);
  });
}

// Add new task (CREATE)
taskForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = taskInput.value.trim();
  if (!title) return;

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  });

  taskInput.value = "";
  loadTasks();
});

loadTasks();