// Ambil elemen
const form = document.getElementById("todo-form");
const taskInput = document.getElementById("task-input");
const dateInput = document.getElementById("date-input");
const errorEl = document.getElementById("form-error");
const taskListEl = document.getElementById("task-list");
const filterSelect = document.getElementById("status-filter");
const deleteAllBtn = document.getElementById("delete-all");

let tasks = []; // { id, text, dueDate, completed }

// Helper: tanggal hari ini dalam format yyyy-mm-dd
function getToday() {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

// Validasi form
function validateForm(text, date) {
  if (!text.trim() || !date) {
    errorEl.textContent = "Task dan due date wajib diisi.";
    return false;
  }

  const today = getToday();
  if (date < today) {
    errorEl.textContent = "Tanggal tidak boleh lebih kecil dari hari ini.";
    return false;
  }

  errorEl.textContent = "";
  return true;
}

// Hitung status
function getStatus(task) {
  const today = getToday();
  if (task.completed) return "completed";
  if (!task.completed && task.dueDate < today) return "overdue";
  return "pending";
}

// Render list task sesuai filter
function renderTasks() {
  taskListEl.innerHTML = "";

  const filterValue = filterSelect.value;
  const filteredTasks = tasks.filter((task) => {
    const status = getStatus(task);
    if (filterValue === "all") return true;
    return status === filterValue;
  });

  if (filteredTasks.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No Task Found...";
    taskListEl.appendChild(empty);
  } else {
    filteredTasks.forEach((task) => {
      const statusKey = getStatus(task);

      const row = document.createElement("div");
      row.className = "task-row";
      row.dataset.id = task.id;

      // kolom task
      const colTask = document.createElement("div");
      colTask.className = "col col-task task-text";
      colTask.textContent = task.text;

      // kolom tanggal
      const colDate = document.createElement("div");
      colDate.className = "col col-date task-date";
      colDate.textContent = task.dueDate;

      row.appendChild(colTask);
      row.appendChild(colDate);

      taskListEl.appendChild(row);
    });
  }

  updateDeleteAllState();
}

// Enable / disable button delete all
function updateDeleteAllState() {
  deleteAllBtn.disabled = tasks.length === 0;
}

// Submit form (ADD)
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const text = taskInput.value;
  const date = dateInput.value;

  if (!validateForm(text, date)) return;

  const newTask = {
    id: Date.now(),
    text: text.trim(),
    dueDate: date,
    completed: false,
  };

  tasks.push(newTask);

  taskInput.value = "";
  dateInput.value = "";
  renderTasks();
});

// Delete all
deleteAllBtn.addEventListener("click", () => {
  if (!tasks.length) return;
  const ok = confirm("Hapus semua task?");
  if (!ok) return;
  tasks = [];
  renderTasks();
});

// Set minimal date di input (tidak bisa pilih sebelum hari ini)
dateInput.setAttribute("min", getToday());

// Render awal
renderTasks();
