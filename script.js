
// =====================================
// CARREGAR TAREFAS
// =====================================

function loadTasks() {

    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks !== null) {
        return JSON.parse(savedTasks);
    }

    return [
        {
            id: 1,
            title: "Estudar JavaScript",
            completed: false
        },
        {
            id: 2,
            title: "Fazer exercícios de programação",
            completed: false
        },
        {
            id: 3,
            title: "Ler um livro sobre desenvolvimento web",
            completed: false
        }
    ];
}


// =====================================
// SALVAR TAREFAS
// =====================================

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}


// =====================================
// VARIÁVEIS
// =====================================

let tasks = loadTasks();

let currentFilter = "all";

const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

const filterButtons = document.querySelectorAll(".filter-button");


// =====================================
// ADICIONAR TAREFAS
// =====================================

function addTask() {

    const taskName = taskInput.value.trim();
    const errorMessage = document.getElementById("errorMessage");

    if (taskName === "") {
        errorMessage.textContent = "Digite uma tarefa!";
        taskInput.focus();
        return;
    }

    errorMessage.textContent = ""; // limpa a mensagem de erro

    const newTask = {
        id: Date.now(),
        title: taskName,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    taskInput.value = "";
    renderTasks();
}


// =====================================
// EXIBIR TAREFAS
// =====================================

function renderTasks() {

    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(function (task) {

        if (currentFilter === "pending") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    if (filteredTasks.length === 0) {
        const li = document.createElement("li");
        li.textContent = "Nenhuma tarefa encontrada.";
        li.classList.add("empty-message");   // ← Classe adicionada
        taskList.appendChild(li);
        return;
    }

    filteredTasks.forEach(function (task) {

        const li = document.createElement("li");
        li.classList.add("task-item");

        const span = document.createElement("span");
        span.classList.add("task-title");
        span.textContent = task.title;

        if (task.completed) {
            span.classList.add("completed");
        }

        // Botão concluir
        const completeButton = document.createElement("button");
        completeButton.classList.add("complete-button");
        completeButton.textContent = task.completed ? "Desfazer" : "Concluir";

        completeButton.addEventListener("click", function () {
            toggleTask(task.id);
        });

        // Botão excluir
        const deleteButton = document.createElement("button");
        deleteButton.classList.add("delete-button");
        deleteButton.textContent = "Excluir";

        deleteButton.addEventListener("click", function () {
            deleteTask(task.id);
        });

        li.appendChild(span);
        li.appendChild(completeButton);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });
}


// =====================================
// CONCLUIR OU REABRIR TAREFAS
// =====================================

function toggleTask(id) {

    tasks = tasks.map(function (task) {

        if (task.id === id) {

            return {
                ...task,
                completed: !task.completed
            };

        }

        return task;

    });

    saveTasks();

    renderTasks();
}


// =====================================
// EXCLUIR TAREFAS
// =====================================

function deleteTask(id) {

    const confirmDelete = confirm("Tem certeza que deseja excluir esta tarefa?");

    if (!confirmDelete) {
        return; // cancela a exclusão
    }

    tasks = tasks.filter(function (task) {
        return task.id !== id;
    });

    saveTasks();
    renderTasks();
}


// =====================================
// FILTROS
// =====================================

function selectFilter(filter) {

    currentFilter = filter;

    filterButtons.forEach(function (button) {

        button.classList.remove("active");

        if (button.dataset.filter === filter) {
            button.classList.add("active");
        }

    });

    renderTasks();
}


// Eventos dos filtros

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const filter = button.dataset.filter;

        selectFilter(filter);

    });

});


// =====================================
// EVENTO DO BOTÃO ADICIONAR
// =====================================

addButton.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});


// =====================================
// INICIALIZAÇÃO
// =====================================

renderTasks();
