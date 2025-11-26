const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");

form.addEventListener("submit", (event) => {
  event.preventDefault(); 
  const taskText = input.value.trim();
  console.log(taskText, "taskText");
  if (!taskText) return;

  const li = document.createElement("li"); 

  li.innerHTML = `
  <span class="task-text">${taskText}</span>
  <div class="group-btn">
     <button class="done">Hoàn thành</button>
     <button class="delete">Xoá</button>
  </div>
  `;

  const deleteBtn = li.querySelector(".delete");
  const doneBtn = li.querySelector(".done");
  const taskSpan = li.querySelector(".task-text");

  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  doneBtn.addEventListener("click", () => {
    taskSpan.classList.toggle("completed");
  });

  list.appendChild(li); 

  input.value = "";
  input.focus();
});
