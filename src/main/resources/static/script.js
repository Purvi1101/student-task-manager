const API_URL = "http://localhost:8080/tasks";

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");

addBtn.addEventListener("click", addTask);

function loadTasks() {
    fetch(API_URL)
        .then(res => res.json())
        .then(tasks => {
            taskList.innerHTML = "";
            tasks.forEach(task => {
                const li = document.createElement("li");
                li.textContent = task.title;
                taskList.appendChild(li);
            });
        });
}

function addTask() {
    const title = taskInput.value.trim();
    if (title === "") return;

    fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title })
    }).then(() => {
        taskInput.value = "";
        loadTasks();
    });
}

loadTasks();
