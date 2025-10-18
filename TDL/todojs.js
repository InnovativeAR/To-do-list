const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

loadTask();
function addTask() {
    if (taskInput.value === '') {
        alert("Write a task!");
    } else {
        let li = document.createElement("li");
        li.innerHTML = taskInput.value;
        taskList.appendChild(li);
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        li.appendChild(deleteButton); 
    }
    taskInput.value = "";
    saveTask();
}

taskList.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");  
        saveTask();
    }
    else if (e.target.tagName === "BUTTON") {
        e.target.parentElement.remove();
        saveTask();
    }   
}, false);

function saveTask() {
    localStorage.setItem("data", taskList.innerHTML);
}
function loadTask() {
    taskList.innerHTML = localStorage.getItem("data");
}