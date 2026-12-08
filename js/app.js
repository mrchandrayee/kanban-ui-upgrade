(() => {
  const dialog = document.querySelector("#taskDialog");
  const form = document.querySelector("#taskForm");
  const titleInput = document.querySelector("#taskTitle");
  const dateInput = document.querySelector("#taskDate");
  const priorityInput = document.querySelector("#taskPriority");
  const statusInput = document.querySelector("#taskStatus");
  const toast = document.querySelector(".toast");
  let activeBoard = null;
  let draggedCard = null;
  let toastTimer;

  function notify(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2100);
  }

  function priorityClass(priority) {
    return priority.toLowerCase();
  }

  function createCard(title, date, priority, premium = false) {
    const card = document.createElement("article");
    card.className = premium ? "premium-task-card" : "task-card";
    card.draggable = true;
    const safeDate = date ? new Date(date + "T00:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric"}) : "No date";
    card.innerHTML = `<strong></strong><div class="task-meta"><span>▦ ${safeDate}</span><em class="${priorityClass(priority)}">${priority}</em><span class="avatar a5">Y</span></div>${premium ? '<div class="task-extra">▧ 0 &nbsp; ◉ 0</div>' : ""}`;
    card.querySelector("strong").textContent = title;
    return card;
  }

  function updateCount(column) {
    const count = column.querySelector(".count");
    if (count) count.textContent = column.querySelectorAll(".task-list > article:not([hidden])").length;
  }

  function refreshBoard(board) {
    board.querySelectorAll(".column").forEach(updateCount);
  }

  function bindCard(card) {
    card.addEventListener("dragstart", () => {
      draggedCard = card;
      card.classList.add("dragging");
      setTimeout(() => card.classList.add("dragging"), 0);
    });
    card.addEventListener("dragend", () => {
      card.classList.remove("dragging");
      document.querySelectorAll(".column").forEach(column => column.classList.remove("drop-active"));
      draggedCard = null;
    });
  }

  // Video-visible drag/drop pattern retained and completed for both boards.
  document.querySelectorAll(".column").forEach(column => {
    column.addEventListener("dragover", event => {
      event.preventDefault();
      column.classList.add("drop-active");
    });
    column.addEventListener("dragleave", event => {
      if (!column.contains(event.relatedTarget)) column.classList.remove("drop-active");
    });
    column.addEventListener("drop", event => {
      event.preventDefault();
      column.classList.remove("drop-active");
      if (!draggedCard) return;
      column.querySelector(".task-list").appendChild(draggedCard);
      const board = column.closest(".board");
      refreshBoard(board);
      notify(`Moved task to ${column.dataset.status.replace("progress","In Progress").replace("todo","To Do").replace("review","Review").replace("done","Done")}`);
    });
  });

  document.querySelectorAll(".task-card,.premium-task-card").forEach(bindCard);

  document.querySelectorAll(".board").forEach(board => {
    board.querySelector(".task-search").addEventListener("input", event => {
      const query = event.target.value.trim().toLowerCase();
      board.querySelectorAll(".column").forEach(column => {
        column.querySelectorAll(".task-list > article").forEach(card => {
          card.hidden = !card.textContent.toLowerCase().includes(query);
        });
        updateCount(column);
      });
    });
    board.querySelector(".add-task").addEventListener("click", () => {
      activeBoard = board;
      statusInput.value = board.id === "basicBoard" ? "todo" : "todo";
      dialog.showModal();
      titleInput.focus();
    });
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    const title = titleInput.value.trim();
    if (!title || !activeBoard) return;
    const premium = activeBoard.id === "premiumBoard";
    const column = activeBoard.querySelector(`.column[data-status="${statusInput.value}"]`) ||
      activeBoard.querySelector('.column[data-status="todo"]');
    const card = createCard(title, dateInput.value, priorityInput.value, premium);
    bindCard(card);
    column.querySelector(".task-list").appendChild(card);
    refreshBoard(activeBoard);
    activeBoard.querySelector(".task-search").value = "";
    activeBoard.querySelectorAll(".task-card,.premium-task-card").forEach(item => item.hidden = false);
    dialog.close();
    form.reset();
    notify("Task created successfully");
  });

  document.querySelectorAll(".more").forEach(button => {
    button.addEventListener("click", () => {
      const column = button.closest(".column");
      const board = column.closest(".board");
      const status = column.dataset.status;
      statusInput.value = status;
      activeBoard = board;
      titleInput.value = "";
      dialog.showModal();
      titleInput.focus();
    });
  });

  // Make the static demo columns' visible totals reflect the actual sample cards.
  document.querySelectorAll(".board").forEach(refreshBoard);
})();