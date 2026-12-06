
// ==========================================
// TODO LIST APP - FRONTEND JAVASCRIPT
// HTML + CSS + Vanilla JavaScript
// Backend: Node.js + Express + MongoDB
// ==========================================

// API CONFIGURATION
const USE_API = true;
const API_BASE_URL = "http://localhost:5000/api/tasks";

// ==========================================
// DOM ELEMENTS
// ==========================================

const taskForm = document.getElementById("task-form");
const taskTitle = document.getElementById("task-title");
const taskDescription = document.getElementById("task-description");
const taskList = document.getElementById("task-list");

const formHeading = document.getElementById("form-heading");
const submitButton = document.getElementById("submit-button");
const cancelEditButton = document.getElementById("cancel-edit");
const formError = document.getElementById("form-error");

const currentDate = document.getElementById("current-date");

const totalCount = document.getElementById("total-count");
const completedCount = document.getElementById("completed-count");
const pendingCount = document.getElementById("pending-count");
const visibleCount = document.getElementById("visible-count");

const addPanel = document.querySelector(".add-panel");

// ==========================================
// APP STATE
// ==========================================

let tasks = [];
let currentFilter = "all";
let editingTaskId = null;

// ==========================================
// LOCAL STORAGE
// Used only when USE_API = false
// ==========================================

function saveTasksLocally() {
    localStorage.setItem("todoTasks", JSON.stringify(tasks));
}

function getLocalTasks() {
    const savedTasks = localStorage.getItem("todoTasks");

    return savedTasks ? JSON.parse(savedTasks) : [];
}

// ==========================================
// API HELPER
// ==========================================

async function apiRequest(url, options = {}) {
    const response = await fetch(url, {
        headers: {
            "Content-Type": "application/json",
            ...options.headers
        },
        ...options
    });

    let result;

    try {
        result = await response.json();
    } catch {
        result = {};
    }

    if (!response.ok || result.success === false) {
        throw new Error(
            result.message || `Request failed: ${response.status}`
        );
    }

    return result;
}

// ==========================================
// GET ALL TASKS
// ==========================================

async function getTasks() {
    if (!USE_API) {
        return getLocalTasks();
    }

    const result = await apiRequest(API_BASE_URL);

    // Your backend returns:
    // { success: true, message: "...", data: [...] }

    if (Array.isArray(result)) {
        return result;
    }

    if (Array.isArray(result.data)) {
        return result.data;
    }

    if (Array.isArray(result.tasks)) {
        return result.tasks;
    }

    return [];
}

// ==========================================
// CREATE TASK
// ==========================================

async function createTask(taskData) {
    if (!USE_API) {
        const newTask = {
            id: Date.now().toString(),
            ...taskData,
            completed: false,
            createdAt: new Date().toISOString()
        };

        tasks.unshift(newTask);
        saveTasksLocally();

        return newTask;
    }

    return await apiRequest(API_BASE_URL, {
        method: "POST",
        body: JSON.stringify(taskData)
    });
}

// ==========================================
// UPDATE TASK
// ==========================================

async function updateTask(id, changes) {
    if (!USE_API) {
        tasks = tasks.map(task => {
            const taskId = task._id || task.id;

            return taskId === id
                ? { ...task, ...changes }
                : task;
        });

        saveTasksLocally();
        return;
    }

    return await apiRequest(
        `${API_BASE_URL}/${encodeURIComponent(id)}`,
        {
            method: "PUT",
            body: JSON.stringify(changes)
        }
    );
}

// ==========================================
// DELETE TASK
// ==========================================

async function deleteTask(id) {
    if (!USE_API) {
        tasks = tasks.filter(task => {
            const taskId = task._id || task.id;
            return taskId !== id;
        });

        saveTasksLocally();
        return;
    }

    return await apiRequest(
        `${API_BASE_URL}/${encodeURIComponent(id)}`,
        {
            method: "DELETE"
        }
    );
}

// ==========================================
// TASK ID HELPER
// MongoDB uses _id
// ==========================================

function getTaskId(task) {
    return String(task._id || task.id);
}

// ==========================================
// DATE
// ==========================================

function updateDate() {
    if (!currentDate) return;

    const today = new Date();

    currentDate.textContent = today.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric"
    });
}

// ==========================================
// FORMAT DATE
// ==========================================

function formatDate(dateValue) {
    if (!dateValue) return "Just now";

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
        return "Recently";
    }

    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
    });
}

// ==========================================
// UPDATE STATISTICS
// ==========================================

function updateStatistics() {
    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed === true
    ).length;

    const pending = total - completed;

    if (totalCount) totalCount.textContent = total;
    if (completedCount) completedCount.textContent = completed;
    if (pendingCount) pendingCount.textContent = pending;
}

// ==========================================
// FILTER TASKS
// ==========================================

function getFilteredTasks() {
    if (currentFilter === "completed") {
        return tasks.filter(task => task.completed === true);
    }

    if (currentFilter === "pending") {
        return tasks.filter(task => task.completed !== true);
    }

    return tasks;
}

// ==========================================
// SHOW ERROR MESSAGE
// ==========================================

function showError(message) {
    if (!formError) {
        alert(message);
        return;
    }

    formError.textContent = message;
    formError.style.display = "block";
}

function clearError() {
    if (!formError) return;

    formError.textContent = "";
    formError.style.display = "none";
}

// ==========================================
// CREATE TASK ELEMENT
// ==========================================

function createTaskElement(task) {
    const taskId = getTaskId(task);

    const card = document.createElement("article");
    card.className = `task-item ${task.completed ? "is-completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-check";
    checkbox.checked = task.completed === true;
    checkbox.setAttribute("aria-label", task.completed ? "Mark task as pending" : "Mark task as completed");

    checkbox.addEventListener("change", async () => {
        await handleToggleTask(taskId, checkbox.checked);
    });

    const details = document.createElement("div");
    details.className = "task-main";

    const title = document.createElement("h3");
    title.className = "task-title";
    title.textContent = task.title || "Untitled task";

    const description = document.createElement("p");
    description.className = "task-description";
    description.textContent = task.description || "";

    const meta = document.createElement("small");
    meta.className = "task-meta";
    meta.textContent = `Created ${formatDate(task.createdAt)}`;

    details.appendChild(title);
    if (task.description) {
        details.appendChild(description);
    }
    details.appendChild(meta);

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "icon-button";
    editButton.title = "Edit task";
    editButton.setAttribute("aria-label", "Edit task");
    editButton.textContent = "Edit";

    editButton.addEventListener("click", () => {
        startEditTask(task);
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "icon-button delete";
    deleteButton.title = "Delete task";
    deleteButton.setAttribute("aria-label", "Delete task");
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", async () => {
        await handleDeleteTask(taskId);
    });

    actions.appendChild(editButton);
    actions.appendChild(deleteButton);

    card.appendChild(checkbox);
    card.appendChild(details);
    card.appendChild(actions);

    return card;
}

// ==========================================
// RENDER TASKS
// ==========================================

function renderTasks() {
    if (!taskList) return;

    taskList.innerHTML = "";

    const filteredTasks = getFilteredTasks();

    if (visibleCount) {
        visibleCount.textContent = `${filteredTasks.length} ${filteredTasks.length === 1 ? "task" : "tasks"}`;
    }

    if (filteredTasks.length === 0) {
        const emptyMessage = document.createElement("div");
        emptyMessage.className = "empty-state";

        let message = "No tasks yet. Add your first task!";

        if (currentFilter === "completed") {
            message = "No completed tasks yet.";
        } else if (currentFilter === "pending") {
            message = "Great! You have no pending tasks.";
        }

        emptyMessage.textContent = message;
        taskList.appendChild(emptyMessage);

        return;
    }

    filteredTasks.forEach(task => {
        taskList.appendChild(createTaskElement(task));
    });
}

// ==========================================
// REFRESH TASKS FROM BACKEND
// ==========================================

async function refreshTasks() {
    try {
        if (taskList) {
            taskList.innerHTML = "<p>Loading tasks...</p>";
        }

        tasks = await getTasks();

        updateStatistics();
        renderTasks();

    } catch (error) {
        console.error("Failed to load tasks:", error);

        if (taskList) {
            taskList.innerHTML = `
                <p class="error-message">
                    Unable to load tasks. Please check your backend server.
                </p>
            `;
        }
    }
}

// ==========================================
// RESET FORM
// ==========================================

function resetForm() {
    if (taskForm) taskForm.reset();

    editingTaskId = null;

    if (formHeading) {
        formHeading.textContent = "Add a New Task";
    }

    if (submitButton) {
        submitButton.textContent = "Add Task";
    }

    if (cancelEditButton) {
        cancelEditButton.style.display = "none";
    }

    clearError();
}

// ==========================================
// START EDIT TASK
// ==========================================

function startEditTask(task) {
    editingTaskId = getTaskId(task);

    if (taskTitle) {
        taskTitle.value = task.title || "";
    }

    if (taskDescription) {
        taskDescription.value = task.description || "";
    }

    if (formHeading) {
        formHeading.textContent = "Edit Task";
    }

    if (submitButton) {
        submitButton.textContent = "Update Task";
    }

    if (cancelEditButton) {
        cancelEditButton.style.display = "inline-block";
    }

    clearError();

    if (addPanel) {
        addPanel.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }

    if (taskTitle) taskTitle.focus();
}

// ==========================================
// HANDLE FORM SUBMISSION
// ==========================================

if (taskForm) {
    taskForm.addEventListener("submit", async event => {
        event.preventDefault();

        clearError();

        const title = taskTitle.value.trim();
        const description = taskDescription.value.trim();

        if (!title) {
            showError("Please enter a task title.");
            taskTitle.focus();
            return;
        }

        const taskData = {
            title,
            description
        };

        try {
            submitButton.disabled = true;
            submitButton.textContent = editingTaskId
                ? "Updating..."
                : "Adding...";

            if (editingTaskId) {
                await updateTask(editingTaskId, taskData);
            } else {
                await createTask(taskData);
            }

            resetForm();
            await refreshTasks();

        } catch (error) {
            console.error("Task submission error:", error);
            showError(error.message || "Unable to save task.");
        } finally {
            submitButton.disabled = false;

            if (!editingTaskId && submitButton) {
                submitButton.textContent = "Add Task";
            }
        }
    });
}

// ==========================================
// HANDLE COMPLETE / UNCOMPLETE
// ==========================================

async function handleToggleTask(id, completed) {
    try {
        await updateTask(id, { completed });
        await refreshTasks();

    } catch (error) {
        console.error("Update task error:", error);
        alert(error.message || "Unable to update task.");
        await refreshTasks();
    }
}

// ==========================================
// HANDLE DELETE
// ==========================================

async function handleDeleteTask(id) {
    const confirmed = confirm(
        "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
        await deleteTask(id);
        await refreshTasks();

        if (editingTaskId === id) {
            resetForm();
        }

    } catch (error) {
        console.error("Delete task error:", error);
        alert(error.message || "Unable to delete task.");
    }
}

// ==========================================
// FILTER BUTTONS
// ==========================================

const filterButtons = document.querySelectorAll(".filter-button");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        currentFilter = button.dataset.filter || "all";

        renderTasks();
    });
});

// ==========================================
// CANCEL EDIT
// ==========================================

if (cancelEditButton) {
    cancelEditButton.addEventListener("click", resetForm);
}

// ==========================================
// INITIALIZE APPLICATION
// ==========================================

async function initializeApp() {
    updateDate();
    await refreshTasks();
}

initializeApp();
