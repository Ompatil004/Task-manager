const API_URL = "http://localhost:5000/api/tasks";

let editingTaskId = null;

async function loadTasks() {
  const res = await fetch(API_URL);
  const tasks = await res.json();

  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach(task => {
    list.innerHTML += `
      <li id="task-${task._id}">
        <span id="task-text-${task._id}" style="text-decoration:${task.completed ? 'line-through' : 'none'}" onclick="startEdit('${task._id}', '${task.title.replace(/'/g, "\\'")}')">
          ${task.title}
        </span>
        <div>
          <button onclick="toggleTask('${task._id}', ${!task.completed})">✔</button>
          <button onclick="startEdit('${task._id}', '${task.title.replace(/'/g, "\\'")}')">✏️</button>
          <button onclick="deleteTask('${task._id}')">❌</button>
        </div>
      </li>
    `;
  });
}

async function addTask() {
  const input = document.getElementById("taskInput");

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: input.value })
  });

  input.value = "";
  loadTasks();
}

async function toggleTask(id, completed) {
  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed })
  });

  loadTasks();
}

async function deleteTask(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  loadTasks();
}

function startEdit(id, title) {
  const taskElement = document.getElementById(`task-${id}`);
  taskElement.innerHTML = `
    <input type="text" id="edit-input-${id}" value="${title}" style="margin-right: 10px; flex-grow: 1;" />
    <div>
      <button onclick="saveEdit('${id}')" style="background: #4CAF50; color: white; border: none; padding: 5px 10px; margin-right: 5px;">Save</button>
      <button onclick="cancelEdit('${id}', '${title.replace(/'/g, "\\'")}')">Cancel</button>
    </div>
  `;
  // Focus the input field and select all text
  const inputField = document.getElementById(`edit-input-${id}`);
  inputField.focus();
  inputField.select();
}

async function saveEdit(id) {
  const inputField = document.getElementById(`edit-input-${id}`);
  const newTitle = inputField.value.trim();

  if (newTitle === '') {
    alert('Task title cannot be empty');
    return;
  }

  try {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle })
    });
    loadTasks(); // Reload tasks to update the display
  } catch (error) {
    console.error('Error updating task:', error);
    alert('Error updating task');
  }
}

function cancelEdit(id, originalTitle) {
  loadTasks(); // Simply reload the tasks to revert to the original state
}

loadTasks();
