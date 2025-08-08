function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskTime = document.getElementById("taskTime");

  const taskText = taskInput.value.trim();
  const taskDateTime = taskTime.value;

  if (taskText === "") return alert("Please enter a task");

  const taskList = document.getElementById("taskList");

  const li = document.createElement("li");

  const taskSpan = document.createElement("span");
  taskSpan.textContent = `${taskText} - ${taskDateTime}`;

  const actionsDiv = document.createElement("div");
  actionsDiv.className = "actions";

  const completeBtn = document.createElement("button");
  completeBtn.textContent = "✔ Done";
  completeBtn.onclick = () => li.classList.toggle("completed");

  const editBtn = document.createElement("button");
  editBtn.textContent = "✏ Edit";
  editBtn.onclick = () => {
    const newTask = prompt("Edit your task:", taskText);
    const newTime = prompt("Edit date/time:", taskDateTime);
    if (newTask) taskSpan.textContent = `${newTask} - ${newTime}`;
  };

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑 Delete";
  deleteBtn.onclick = () => li.remove();

  actionsDiv.appendChild(completeBtn);
  actionsDiv.appendChild(editBtn);
  actionsDiv.appendChild(deleteBtn);

  li.appendChild(taskSpan);
  li.appendChild(actionsDiv);
  taskList.appendChild(li);

  taskInput.value = "";
  taskTime.value = "";
}