const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) {
    return;
  }

  const item = document.createElement("li");
  item.className = "todo-item";
  item.textContent = text;

  list.appendChild(item);
  form.reset();
  input.focus();
});
