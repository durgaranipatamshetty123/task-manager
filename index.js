const addBtn = document.getElementById("add-btn");
    const taskInput = document.getElementById("task");
    const taskList = document.getElementById("task-list");
    const themeToggle = document.getElementById("theme-toggle");

    // Add Task
    addBtn.addEventListener("click", () => {
      const taskText = taskInput.value.trim();
      if (taskText === "") return;

      const li = document.createElement("li");
      li.innerHTML = `
        <span>${taskText}</span>
        <div class="task-actions">
          <button class="complete-btn">✔</button>
          <button class="delete-btn">✖</button>
        </div>
      `;

      // Complete task
      li.querySelector(".complete-btn").addEventListener("click", () => {
        li.classList.toggle("completed");
      });

      // Delete task
      li.querySelector(".delete-btn").addEventListener("click", () => {
        li.remove();
      });

      taskList.appendChild(li);
      taskInput.value = "";
    });

    // Toggle Dark/Light Mode
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
    });