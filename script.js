const list = document.querySelector(".todo-list");
const input = document.getElementById("todo-input");
const counter = document.getElementById("todo-count");
let currentFilter = "all";
const clearCompletedBtn = document.getElementById("clear-completed");

input.addEventListener("keydown", function(event)
{
    if(event.key === "Enter"){
        const text = input.value.trim();
        
        if(text === "") return;

        const li = document.createElement("li");
        
        const span = document.createElement("span");
        span.className = "text";
        span.textContent = text;

        const btn = document.createElement("button");
        btn.className = "destroy";
        btn.textContent = "×";

        li.appendChild(span);
        li.appendChild(btn);
        list.appendChild(li);
        updateCounter();
        input.value = "";
        applyFilter();
        saveTodos();
    }
});

list.addEventListener("click", function(event) {
    if (event.target.classList.contains("destroy")) {
        event.target.parentElement.remove();
        updateCounter();
        applyFilter();
        saveTodos();
        return;
        }
    if (event.target.classList.contains("text")) {
        event.target.parentElement.classList.toggle("completed");
        updateCounter();
        applyFilter();
        saveTodos();
        }
});

function updateCounter() {
    const items = list.querySelectorAll("li");
    let activeCount=0;
    items.forEach(function(item){
        if(!item.classList.contains("completed")){
            activeCount++;
        }
    })
    counter.textContent = activeCount + (activeCount === 1 ? " item left" : " items left");
}

function applyFilter() {
  const items = list.querySelectorAll("li");

  items.forEach(function (item) {
    const isCompleted = item.classList.contains("completed");

    if (currentFilter === "all") {
      item.style.display = "";
    } else if (currentFilter === "active") {
      item.style.display = isCompleted ? "none" : "";
    } else if (currentFilter === "completed") {
      item.style.display = isCompleted ? "" : "none";
    }
  });
}

const filterButtons = document.querySelectorAll(".filter");

filterButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    currentFilter = btn.dataset.filter;

    filterButtons.forEach(function (b) {
      b.classList.remove("selected");
    });
    btn.classList.add("selected");

    applyFilter();
    saveTodos();
  });
});

clearCompletedBtn.addEventListener("click", function () {
  const completedItems = list.querySelectorAll("li.completed");

  completedItems.forEach(function (item) {
    item.remove();
  });

  updateCounter();
  applyFilter();
  saveTodos();
});

const STORAGE_KEY = "todos";

function saveTodos() {
  const items = list.querySelectorAll("li");
  const data = [];

  items.forEach(function (li) {
    const textEl = li.querySelector(".text");
    const text = textEl ? textEl.textContent : "";
    const completed = li.classList.contains("completed");

    data.push({ text: text, completed: completed });
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function loadTodos() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;

  const data = JSON.parse(raw);

  data.forEach(function (todo) {
    const li = document.createElement("li");
    if (todo.completed) li.classList.add("completed");

    const span = document.createElement("span");
    span.className = "text";
    span.textContent = todo.text;

    const btn = document.createElement("button");
    btn.className = "destroy";
    btn.textContent = "×";

    li.appendChild(span);
    li.appendChild(btn);
    list.appendChild(li);
  });
}

loadTodos();
updateCounter();
applyFilter();