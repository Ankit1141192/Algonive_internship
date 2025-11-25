let taskList = JSON.parse(localStorage.getItem("tasks")) || [];

const titleInput = document.getElementById("titleInput");
const descInput = document.getElementById("descInput");
const dateInput = document.getElementById("dateInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskContainer = document.getElementById("taskList");
const filter = document.getElementById("filter");

addTaskBtn.addEventListener("click", addTask);
filter.addEventListener("change", renderTasks);

function addTask() {
    if (!titleInput.value || !dateInput.value) {
        alert("Title and Due Date are required!");
        return;
    }
    const task = {
        id: Date.now(),
        title: titleInput.value,
        desc: descInput.value,
        date: dateInput.value,
        completed: false,
    };

    taskList.push(task);
    saveTasks();
    renderTasks();

    titleInput.value = "";
    descInput.value = "";
    dateInput.value = "";
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(taskList));
}

function renderTasks() {
    taskContainer.innerHTML = "";

    let filteredTasks = taskList.filter(task => {
        if (filter.value === "completed") return task.completed;
        if (filter.value === "pending") return !task.completed;
        return true;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task";
        let isReminder = checkReminder(task.date);

        li.innerHTML = `
            <div>
                <h3 class="${task.completed ? 'completed' : ''}">${task.title}</h3>
                <p class="small">${task.desc}</p>
                <p class="small ${isReminder ? 'reminder' : ''}">
                    Due: ${task.date} ${isReminder ? "(Due Soon!)" : ""}
                </p>
            </div>

            <div>
                <button onclick="toggleComplete(${task.id})">
                    ${task.completed ? "Undo" : "Done"}
                </button>
                <button style="background:#d9534f" onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;

        taskContainer.appendChild(li);
    });
}
function toggleComplete(id) {
    taskList = taskList.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
    );
    saveTasks();
    renderTasks();
}

// Delete task
function deleteTask(id) {
    taskList = taskList.filter(t => t.id !== id);
    saveTasks();
    renderTasks();
}

function checkReminder(taskDate) {
    const today = new Date();
    const due = new Date(taskDate);

    const diff = (due - today) / (1000 * 60 * 60 * 24);

    return diff >= 0 && diff <= 2; 
}

// Initial Load
renderTasks();
