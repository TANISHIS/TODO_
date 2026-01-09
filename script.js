let todos = [];
let filteredTodos = [];

fetch("https://jsonplaceholder.typicode.com/todos")
    .then(response => response.json())
    .then(data => {
        todos = data;
        filteredTodos = todos;
        displayTodos(filteredTodos);
    });

function displayTodos(list) {
    const tableBody = document.getElementById("todoTable");
    tableBody.innerHTML = "";

    list.forEach(todo => {
        const row = document.createElement("tr");

        row.className = todo.completed ? "completed" : "uncompleted";

        row.innerHTML = `
            <td>${todo.id}</td>
            <td>${todo.title}</td>
            <td>${todo.completed ? "Completed" : "Not Completed"}</td>
            <td>
                <button onclick="toggleStatus(${todo.id})">
                    Change Status
                </button>
            </td>
        `;

        tableBody.appendChild(row);
    });
}

function toggleStatus(id) {
    todos.forEach(todo => {
        if (todo.id === id) {
            todo.completed = !todo.completed;
        }
    });

    displayTodos(filteredTodos);
}

function showAll() {
    filteredTodos = todos;
    displayTodos(filteredTodos);
}

function showCompleted() {
    filteredTodos = todos.filter(todo => todo.completed === true);
    displayTodos(filteredTodos);
}

function showUncompleted() {
    filteredTodos = todos.filter(todo => todo.completed === false);
    displayTodos(filteredTodos);
}