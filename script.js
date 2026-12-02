const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const remaining = document.getElementById("remaining");
const total = document.getElementById("total");
const clearBtn = document.getElementById("clearBtn");
const emptyMessage = document.getElementById("emptyMessage");
const filterButtons = document.querySelectorAll(".filter");

// Load saved tasks, or start with an empty array.
let tasks = [];

try {
  tasks = JSON.parse(localStorage.getItem("todoTasks")) || [];
} catch (error) {
  tasks = [];
}

let currentFilter = "all";

// Save the current task list in this browser.
function saveTasks() {
  localStorage.setItem("todoTasks", JSON.stringify(tasks));
}

// Add a new task.
function addTask(text) {
  const cleanText = text.trim();

  if (!cleanText) {
    return;
  }

  tasks.push({
    id: Date.now(),
    text: cleanText,
    completed: false
  });

  saveTasks();
  displayTasks();
}

// Display tasks based on the selected filter.
function displayTasks() {
  taskList.innerHTML = "";

  const filteredTasks = tasks.filter((task) => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  filteredTasks.forEach((task) => {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark ${task.text} as completed`);

    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      saveTasks();
      displayTasks();
    });

    const span = document.createElement("span");
    span.textContent = task.text;
    span.className = "task-text";
    if (task.completed) span.classList.add("completed");

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.addEventListener("click", () => {
      tasks = tasks.filter((item) => item.id !== task.id);
      saveTasks();
      displayTasks();
    });

    li.append(checkbox, span, deleteBtn);
    taskList.appendChild(li);
  });

  const pendingCount = tasks.filter((task) => !task.completed).length;
  remaining.textContent = `${pendingCount} tasks remaining`;
  total.textContent = `${tasks.length} total`;
  clearBtn.disabled = !tasks.some((task) => task.completed);

  emptyMessage.style.display = filteredTasks.length === 0 ? "block" : "none";
}

// Handle form submission, including pressing Enter.
taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addTask(taskInput.value);
  taskInput.value = "";
  taskInput.focus();
});

// Change the task filter.
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    displayTasks();
  });
});

// Remove all completed tasks.
clearBtn.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.completed);
  saveTasks();
  displayTasks();
});

// Show saved tasks when the page opens.
displayTasks();
