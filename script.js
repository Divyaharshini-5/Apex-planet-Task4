// ------------------- TO-DO LIST -------------------
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task;
    li.addEventListener("click", () => removeTask(index));
    taskList.appendChild(li);
  });
}

function addTask() {
  const task = taskInput.value.trim();
  if (task) {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    taskInput.value = "";
    loadTasks();
  }
}

function removeTask(index) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}

addTaskBtn.addEventListener("click", addTask);
document.addEventListener("DOMContentLoaded", loadTasks);

// ------------------- PRODUCT LISTING -------------------
const products = [
  { name: "Smartphone", category: "electronics", price: 300 },
  { name: "Laptop", category: "electronics", price: 800 },
  { name: "T-Shirt", category: "clothing", price: 20 },
  { name: "Jeans", category: "clothing", price: 40 }
];

const productContainer = document.getElementById("productContainer");
const filterSelect = document.getElementById("filter");
const sortSelect = document.getElementById("sort");

function displayProducts(items) {
  productContainer.innerHTML = "";
  items.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `<h4>${product.name}</h4><p>$${product.price}</p>`;
    productContainer.appendChild(card);
  });
}

function filterAndSort() {
  let filtered = [...products];
  
  const category = filterSelect.value;
  if (category !== "all") {
    filtered = filtered.filter(p => p.category === category);
  }

  if (sortSelect.value === "low-high") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortSelect.value === "high-low") {
    filtered.sort((a, b) => b.price - a.price);
  }

  displayProducts(filtered);
}

filterSelect.addEventListener("change", filterAndSort);
sortSelect.addEventListener("change", filterAndSort);

document.addEventListener("DOMContentLoaded", () => {
  displayProducts(products);
});
