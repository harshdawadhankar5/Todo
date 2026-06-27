const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const filterBtns = document.querySelectorAll(".filter-btn");
const clearAllBtn = document.getElementById("clearAllBtn");
const emptyMessage = document.getElementById("emptyMessage");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const themeToggle = document.getElementById("themeToggle");

// Add Task
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <span class="task-text">${taskText}</span>

        <div class="actions">
            <button class="edit-btn">✏️</button>
            <button class="complete-btn">✔</button>
            <button class="delete-btn">🗑️</button>
        </div>
    `;

    taskList.appendChild(li);

    addTaskEvents(li);

    taskInput.value = "";

    updateTaskCount();
    updateProgress();
    saveTasks();

    const activeFilter = document.querySelector(".filter-btn.active");
    filterTasks(activeFilter.dataset.filter);
}

// Edit, Complete, Delete Events
function addTaskEvents(li) {

    // Edit
    li.querySelector(".edit-btn").addEventListener("click", function () {

        const taskText = li.querySelector(".task-text");

        const updatedTask = prompt(
            "Edit your task:",
            taskText.textContent
        );

        if (updatedTask !== null && updatedTask.trim() !== "") {
            taskText.textContent = updatedTask.trim();

            saveTasks();
        }
    });

    // Complete
    li.querySelector(".complete-btn").addEventListener("click", function () {

        li.classList.toggle("completed");

        saveTasks();
        updateProgress();

        const activeFilter = document.querySelector(".filter-btn.active");
        filterTasks(activeFilter.dataset.filter);
    });

    // Delete
    li.querySelector(".delete-btn").addEventListener("click", function () {

        li.classList.add("fade-out");

        setTimeout(() => {

            li.remove();

            updateTaskCount();
            updateProgress();
            saveTasks();

        }, 300);
    });
}

// Counter
function updateTaskCount() {

    const totalTasks = taskList.children.length;

    taskCount.textContent = totalTasks;

    if (totalTasks === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }
}

// Progress
function updateProgress() {

    const totalTasks = taskList.children.length;

    const completedTasks =
        taskList.querySelectorAll(".completed").length;

    const percentage =
        totalTasks === 0
            ? 0
            : Math.round((completedTasks / totalTasks) * 100);

    progressBar.style.width = percentage + "%";

    progressText.textContent =
        `Progress: ${percentage}%`;
}

// Save
function saveTasks() {
    localStorage.setItem("tasks", taskList.innerHTML);
}

// Load
function loadTasks() {

    taskList.innerHTML =
        localStorage.getItem("tasks") || "";

    const tasks = taskList.querySelectorAll("li");

    tasks.forEach((li) => {
        addTaskEvents(li);
    });

    updateTaskCount();
    updateProgress();
}

// Filter
function filterTasks(filter) {

    const tasks = taskList.querySelectorAll("li");

    tasks.forEach((task) => {

        switch (filter) {

            case "active":
                task.style.display =
                    task.classList.contains("completed")
                        ? "none"
                        : "flex";
                break;

            case "completed":
                task.style.display =
                    task.classList.contains("completed")
                        ? "flex"
                        : "none";
                break;

            default:
                task.style.display = "flex";
        }
    });
}

// Filter Buttons
filterBtns.forEach((btn) => {

    btn.addEventListener("click", function () {

        filterBtns.forEach((b) => {
            b.classList.remove("active");
        });

        btn.classList.add("active");

        filterTasks(btn.dataset.filter);
    });
});

// Add Button
addBtn.addEventListener("click", addTask);

// Enter Key
taskInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {
        addTask();
    }
});

// Clear All
clearAllBtn.addEventListener("click", function () {

    if (confirm("Are you sure you want to delete all tasks?")) {

        taskList.innerHTML = "";

        updateTaskCount();
        updateProgress();
        saveTasks();
    }
});

// Dark Mode
themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");
});

// Start App
loadTasks();