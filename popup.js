document.addEventListener('DOMContentLoaded', () => {
  const taskInput = document.getElementById('taskInput');
  const addTaskBtn = document.getElementById('addTaskBtn');
  const taskList = document.getElementById('taskList');

  // Load tasks from storage
  if (typeof chrome !== 'undefined' && chrome.storage) {
    chrome.storage.sync.get(['tasks'], (result) => {
      const tasks = result.tasks || [];
      renderTasks(tasks);
    });
  }

  // Add a new task
  addTaskBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    if (taskText) {
      if (typeof chrome !== 'undefined' && chrome.storage) {
        chrome.storage.sync.get(['tasks'], (result) => {
          const tasks = result.tasks || [];
          tasks.push({ text: taskText, completed: false });
          chrome.storage.sync.set({ tasks }, () => {
            renderTasks(tasks);
            taskInput.value = '';
          });
        });
      } else {
        // Mock rendering for the screenshot
        const tasks = [{ text: taskText, completed: false }];
        renderTasks(tasks);
        taskInput.value = '';
      }
    }
  });

  // Render tasks in the list
  function renderTasks(tasks) {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
      const li = document.createElement('li');
      li.textContent = task.text;
      if (task.completed) {
        li.classList.add('completed');
      }

      // Toggle completed status
      li.addEventListener('click', () => {
        if (typeof chrome !== 'undefined' && chrome.storage) {
          tasks[index].completed = !tasks[index].completed;
          chrome.storage.sync.set({ tasks }, () => {
            renderTasks(tasks);
          });
        }
      });

      // Add delete button
      const deleteBtn = document.createElement('button');
      deleteBtn.textContent = 'Delete';
      deleteBtn.classList.add('delete-btn');
      deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent the li click event from firing
        if (typeof chrome !== 'undefined' && chrome.storage) {
          tasks.splice(index, 1);
          chrome.storage.sync.set({ tasks }, () => {
            renderTasks(tasks);
          });
        } else {
            li.remove();
        }
      });

      li.appendChild(deleteBtn);
      taskList.appendChild(li);
    });
  }
});
