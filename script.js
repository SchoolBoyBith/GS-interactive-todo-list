const input = document.getElementById('task-input');
const button = document.getElementById('add-task');
const list = document.getElementById('task-list');
const clearButton = document.getElementById('clear-tasks');

clearButton.addEventListener('click', () => {
  list.innerHTML = '';
});

button.addEventListener('click', () => {
  const value = input.value.trim();
  if (!value) return;

  const li = document.createElement('li');
  li.textContent = value;

  // Toggle done
  li.addEventListener('click', () => li.classList.toggle('done'));

  // Remove on double click
  li.addEventListener('dblclick', () => li.remove());

  list.appendChild(li);
  input.value = '';
});
