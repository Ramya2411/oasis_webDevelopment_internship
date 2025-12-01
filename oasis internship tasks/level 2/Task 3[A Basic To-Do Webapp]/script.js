const form = document.getElementById("taskForm");
const titleInput = document.getElementById("title");
const descInput = document.getElementById("desc");
const errorP = document.getElementById("error");

const pendingList = document.getElementById("pendingList");
const completedList = document.getElementById("completedList");

let tasks = [];
let editId = null;

function formatDateTime(date) {
  return date.toLocaleString();
}

function renderLists() {
  pendingList.innerHTML = "";
  completedList.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.className = "task-item" + (task.completed ? " completed" : "");
    li.dataset.id = task.id;

    const mainDiv = document.createElement("div");
    mainDiv.className = "task-main";
    const titleEl = document.createElement("span");
    titleEl.className = "task-title";
    titleEl.textContent = task.title;
    const descEl = document.createElement("span");
    descEl.className = "task-desc";
    descEl.textContent = task.description;
    const metaEl = document.createElement("span");
    metaEl.className = "task-meta";
    metaEl.textContent = `Added: ${formatDateTime(task.createdAt)}`
      + (task.completed && task.completedAt ? ` | Completed: ${formatDateTime(task.completedAt)}` : "");
    mainDiv.append(titleEl, descEl, metaEl);

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = task.completed ? "Completed" : "Pending";

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const completeBtn = document.createElement("button");
    completeBtn.className = "btn btn-secondary";
    completeBtn.textContent = task.completed ? "Mark Pending" : "Mark Done";
    completeBtn.addEventListener("click", () => toggleComplete(task.id));

    const editBtn = document.createElement("button");
    editBtn.className = "btn btn-secondary";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => startEdit(task.id));

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn btn-danger";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => deleteTask(task.id));

    actions.append(completeBtn, editBtn, deleteBtn);

    li.append(badge, mainDiv, actions);

    if (task.completed) {
      completedList.appendChild(li);
    } else {
      pendingList.appendChild(li);
    }
  });
}

function addTask(title, description) {
  const newTask = {
    id: Date.now().toString(),
    title,
    description,
    createdAt: new Date(),
    completed: false,
    completedAt: null
  };
  tasks.push(newTask);
  renderLists();
}

function startEdit(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;
  titleInput.value = task.title;
  descInput.value = task.description;
  editId = id;
  errorP.textContent = "Editing task. Click Save to update.";
}

function updateTask(id, title, description) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;
  task.title = title;
  task.description = description;
  renderLists();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  renderLists();
}

function toggleComplete(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;
  task.completed = !task.completed;
  task.completedAt = task.completed ? new Date() : null;
  renderLists();
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const title = titleInput.value.trim();
  const desc = descInput.value.trim();

  if (!title || !desc) {
    errorP.textContent = "Please fill out both Title and Description.";
    return;
  }

  errorP.textContent = "";

  if (editId) {
    updateTask(editId, title, desc);
    editId = null;
  } else {
    addTask(title, desc);
  }

  form.reset();
});

// initial render
renderLists();
