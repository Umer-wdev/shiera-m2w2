const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");

let todos = JSON.parse(localStorage.getItem("todos-v1")) || [];

function persist() {
    localStorage.setItem("todos-v1", JSON.stringify(todos));
}

function render() {
    todoList.innerHTML = "";

    todos.forEach((todo, index) => {

        const li = document.createElement("li");

        li.className = "todo-item";
        li.draggable = true;
        li.dataset.index = index;

        li.innerHTML = `
            <span class="${todo.completed ? "completed" : ""}">
                ${todo.text}
            </span>

            <div class="todo-actions">
                <button data-action="toggle" data-index="${index}">
                    ${todo.completed ? "Undo" : "✓"}
                </button>

                <button data-action="edit" data-index="${index}">
                    Edit
                </button>

                <button data-action="delete" data-index="${index}">
                    Delete
                </button>
            </div>
        `;

        todoList.appendChild(li);
    });
}


// Add Todo
todoForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const text = todoInput.value.trim();

    if (text === "") {
        return;
    }

    todos = [
        ...todos,
        {
            text: text,
            completed: false
        }
    ];

    persist();
    render();

    todoInput.value = "";
});


// ONE event listener for all buttons
todoList.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) {
        return;
    }

    const index = Number(button.dataset.index);
    const action = button.dataset.action;


    // Check / Undo
    if (action === "toggle") {

        todos[index].completed =
            !todos[index].completed;

    }


    // Delete
    if (action === "delete") {

        todos = todos.filter(
            (_, i) => i !== index
        );

    }


    // Edit
    if (action === "edit") {

        const newText = prompt(
            "Edit your todo:",
            todos[index].text
        );

        if (
            newText !== null &&
            newText.trim() !== ""
        ) {
            todos[index].text =
                newText.trim();
        }
    }


    persist();
    render();
});


// ==============================
// DRAG & DROP
// ==============================

let draggedIndex = null;


// Start dragging
todoList.addEventListener("dragstart", function(event) {

    const item = event.target.closest(".todo-item");

    if (!item) {
        return;
    }

    draggedIndex = Number(item.dataset.index);

    item.classList.add("dragging");
});


// Drag over another item
todoList.addEventListener("dragover", function(event) {

    event.preventDefault();

    const item = event.target.closest(".todo-item");

    if (!item) {
        return;
    }

    item.classList.add("drag-over");
});


// Remove drag-over effect
todoList.addEventListener("dragleave", function(event) {

    const item = event.target.closest(".todo-item");

    if (!item) {
        return;
    }

    item.classList.remove("drag-over");
});


// Drop
todoList.addEventListener("drop", function(event) {

    event.preventDefault();

    const targetItem =
        event.target.closest(".todo-item");

    if (!targetItem) {
        return;
    }

    const targetIndex =
        Number(targetItem.dataset.index);


    if (
        draggedIndex === null ||
        draggedIndex === targetIndex
    ) {
        return;
    }


    const draggedTodo =
        todos[draggedIndex];


    todos.splice(draggedIndex, 1);


    todos.splice(
        targetIndex,
        0,
        draggedTodo
    );


    persist();
    render();

    draggedIndex = null;
});


// Drag ended
todoList.addEventListener("dragend", function(event) {

    const item = event.target.closest(".todo-item");

    if (item) {
        item.classList.remove("dragging");
    }

    document
        .querySelectorAll(".drag-over")
        .forEach(element => {
            element.classList.remove("drag-over");
        });

    draggedIndex = null;
});


// Load saved todos
render();