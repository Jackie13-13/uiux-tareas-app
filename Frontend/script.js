const modal = document.getElementById("modal");
const openModal = document.getElementById("openModal");
const saveTask = document.getElementById("saveTask");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

openModal.addEventListener("click", () => {
  modal.style.display = "block";
});

saveTask.addEventListener("click", () => {
  const task = taskInput.value;
  if (task !== "") {
    const li = document.createElement("li");
    li.textContent = task;
    taskList.appendChild(li);
    taskInput.value = "";
    modal.style.display = "none";
  }
});
