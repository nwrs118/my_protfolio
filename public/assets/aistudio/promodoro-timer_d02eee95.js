const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("start");
const resetBtn = document.getElementById("reset");
const toggleThemeBtn = document.getElementById("toggle-theme");
const alarm = document.getElementById("alarm");
const progress = document.getElementById("progress");
const quoteEl = document.getElementById("quote");

const quotes = [
  "Reste concentré et avance pas à pas.",
  "Chaque minute compte.",
  "Tu es plus productif que tu ne le crois.",
  "Fais une pause, ton cerveau te remerciera.",
  "Respire. Focus. Répète."
];

let interval = null;
let isRunning = false;
let isWorkSession = true;
let sessionCount = 0;
let currentTime = 1500;
let fullTime = 1500;

// Fonctions du timer
function setTimes() {
  const w = parseInt(document.getElementById("work-time").value) || 25;
  const b = parseInt(document.getElementById("break-time").value) || 5;
  const l = parseInt(document.getElementById("long-break-time").value) || 15;
  return {
    work: w * 60,
    break: b * 60,
    longBreak: l * 60
  };
}

function updateDisplay() {
  const minutes = Math.floor(currentTime / 60);
  const seconds = currentTime % 60;
  timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  const percent = 100 - (currentTime / fullTime) * 100;
  progress.style.width = `${percent}%`;
}

function startTimer() {
  if (!isRunning) {
    const times = setTimes();
    fullTime = currentTime;
    startBtn.textContent = "Pause";
    startBtn.classList.remove("btn-success");
    startBtn.classList.add("btn-warning");
    
    interval = setInterval(() => {
      if (currentTime > 0) {
        currentTime--;
        updateDisplay();
      } else {
        clearInterval(interval);
        isRunning = false;
        alarm.currentTime = 0;
        alarm.play();
        quoteEl.textContent = quotes[Math.floor(Math.random() * quotes.length)];

        if (isWorkSession) {
          sessionCount++;
          if (sessionCount % 4 === 0) {
            currentTime = times.longBreak;
          } else {
            currentTime = times.break;
          }
        } else {
          currentTime = times.work;
        }
        isWorkSession = !isWorkSession;
        fullTime = currentTime;
        updateDisplay();
        startTimer();
      }
    }, 1000);
    isRunning = true;
  } else {
    clearInterval(interval);
    isRunning = false;
    startBtn.textContent = "Reprendre";
    startBtn.classList.remove("btn-warning");
    startBtn.classList.add("btn-success");
  }
}

function resetTimer() {
  clearInterval(interval);
  isRunning = false;
  const times = setTimes();
  currentTime = times.work;
  fullTime = currentTime;
  isWorkSession = true;
  startBtn.textContent = "Démarrer";
  startBtn.classList.remove("btn-warning");
  startBtn.classList.add("btn-success");
  updateDisplay();
}

// Gestion des tâches
function addTask() {
  const taskInput = document.getElementById("new-task");
  const taskList = document.getElementById("task-list");
  
  if (taskInput.value.trim() !== "") {
    const taskId = Date.now();
    const taskItem = createTaskElement({
      id: taskId,
      text: taskInput.value.trim(),
      completed: false,
      priority: "medium"
    });
    
    taskList.appendChild(taskItem);
    taskInput.value = "";
    saveTasks();
  }
}

function createTaskElement(task) {
  const allowedPriorities = ["high", "medium", "low"];
  const safePriority = allowedPriorities.includes(task.priority) ? task.priority : "medium";
  const taskItem = document.createElement("div");
  taskItem.className = "task-item";
  taskItem.dataset.id = String(task.id);

  const priorityDiv = document.createElement("div");
  priorityDiv.className = `task-priority priority-${safePriority}`;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "task-checkbox";
  checkbox.checked = Boolean(task.completed);
  checkbox.addEventListener("change", () => toggleTaskCompletion(task.id));

  const span = document.createElement("span");
  span.className = task.completed ? "task-text completed" : "task-text";
  span.textContent = String(task.text || "");

  const actions = document.createElement("div");
  actions.className = "task-actions";

  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.className = "task-btn edit";
  editBtn.addEventListener("click", () => editTask(task.id));
  const editIcon = document.createElement("i");
  editIcon.className = "fas fa-edit";
  editBtn.appendChild(editIcon);

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "task-btn delete";
  deleteBtn.addEventListener("click", () => deleteTask(task.id));
  const deleteIcon = document.createElement("i");
  deleteIcon.className = "fas fa-trash";
  deleteBtn.appendChild(deleteIcon);

  actions.appendChild(editBtn);
  actions.appendChild(deleteBtn);
  taskItem.appendChild(priorityDiv);
  taskItem.appendChild(checkbox);
  taskItem.appendChild(span);
  taskItem.appendChild(actions);
  return taskItem;
}

function toggleTaskCompletion(taskId) {
  const taskItem = document.querySelector(`.task-item[data-id="${CSS.escape(String(taskId))}"]`);
  if (!taskItem) return;
  const taskText = taskItem.querySelector('.task-text');
  const checkbox = taskItem.querySelector('.task-checkbox');
  
  taskText.classList.toggle('completed', checkbox.checked);
  saveTasks();
}

function editTask(taskId) {
  const taskItem = document.querySelector(`.task-item[data-id="${CSS.escape(String(taskId))}"]`);
  if (!taskItem) return;
  const taskText = taskItem.querySelector('.task-text');
  const currentText = taskText.textContent;
  
  const newText = prompt("Modifier la tâche:", currentText);
  if (newText !== null && newText.trim() !== "") {
    taskText.textContent = newText.trim();
    saveTasks();
  }
}

function deleteTask(taskId) {
  if (confirm("Supprimer cette tâche ?")) {
    const taskItem = document.querySelector(`.task-item[data-id="${CSS.escape(String(taskId))}"]`);
    if (!taskItem) return;
    taskItem.classList.add('fade-out');
    setTimeout(() => {
      taskItem.remove();
      saveTasks();
    }, 300);
  }
}

function saveTasks() {
  const tasks = [];
  document.querySelectorAll('.task-item').forEach(taskItem => {
    tasks.push({
      id: taskItem.dataset.id,
      text: taskItem.querySelector('.task-text').textContent,
      completed: taskItem.querySelector('.task-checkbox').checked,
      priority: taskItem.querySelector('.task-priority').className.includes('high') ? 'high' : 
               taskItem.querySelector('.task-priority').className.includes('medium') ? 'medium' : 'low'
    });
  });
  localStorage.setItem('pomodoroTasks', JSON.stringify(tasks));
  updateTaskStats();
}

function loadTasks() {
  let savedTasks = [];
  try {
    const parsed = JSON.parse(localStorage.getItem('pomodoroTasks'));
    if (Array.isArray(parsed)) savedTasks = parsed;
  } catch (e) {
    savedTasks = [];
  }
  savedTasks.forEach(task => {
    if (!task || typeof task !== "object") return;
    document.getElementById("task-list").appendChild(createTaskElement(task));
  });
  updateTaskStats();
}

function updateTaskStats() {
  const totalTasks = document.querySelectorAll('.task-item').length;
  const completedTasks = document.querySelectorAll('.task-checkbox:checked').length;
  document.getElementById("completed-tasks").textContent = completedTasks;
  document.getElementById("pending-tasks").textContent = totalTasks - completedTasks;
}

// Événements
startBtn.addEventListener("click", startTimer);
resetBtn.addEventListener("click", resetTimer);

document.addEventListener("keydown", (e) => {
  if (e.code === "Space") startTimer();
  if (e.key === "r") resetTimer();
});

toggleThemeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem('darkMode', document.body.classList.contains('dark'));
});

window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.custom-navbar');
  navbar.classList.toggle('scrolled', window.scrollY > 10);
});

document.getElementById("new-task").addEventListener("keypress", function(e) {
  if (e.key === "Enter") addTask();
});

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
  loadTasks();
  if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark');
  }
  resetTimer();
});