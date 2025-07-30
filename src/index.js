import "./styles.css"

const projects = { "Main": [] };

const displayController = (function (doc) {
    let currentProject = "Main";

    const getCurrentProject = () => currentProject;

    const drawTodo = function (project, todoNum) {
        const todo = projects[project][todoNum]
        const todoDiv = doc.createElement("div");
        const heading = doc.createElement("div");
        const description = doc.createElement("div");
        const date = doc.createElement("div");
        const doneButton = doc.createElement("button");
        heading.textContent = todo.title;
        description.textContent = todo.description;
        date.textContent = todo.dueDate;
        doneButton.textContent = "Complete";
        todoDiv.appendChild(doneButton);
        todoDiv.appendChild(heading);
        todoDiv.appendChild(description);
        todoDiv.appendChild(date);
        todoDiv.classList.add("todo");
        heading.classList.add("todo-heading");
        description.classList.add("todo-desc");
        date.classList.add("todo-date");
        doneButton.classList.add("done-button");
        doneButton.addEventListener("click", () => {
            projects[project].splice(todoNum, 1);
            todoDiv.remove();
        });
        doc.querySelector(".main-todos-area").appendChild(todoDiv);
    }

    const drawProjectLinks = function () {
        const sidebarArea = doc.querySelector('.sidebar-projects');
        sidebarArea.textContent = "";
        for (let project in projects) {
            const projectTitle = doc.createElement('button');
            projectTitle.classList.add("project-title");
            projectTitle.textContent = project;
            sidebarArea.appendChild(projectTitle);
            projectTitle.addEventListener("click", () => {
                drawTodos(project);
            });
        }
    }

    const drawTodos = function (project) {
        currentProject = project;
        const mainTodosArea = doc.querySelector(".main-todos-area");
        mainTodosArea.textContent = "";
        const h1 = doc.createElement("h1");
        h1.textContent = project;
        mainTodosArea.appendChild(h1);
        for (let i = 0; i < projects[project].length; ++i)
            drawTodo(project, i);
    }
    return { drawTodos, drawProjectLinks, getCurrentProject };
})(document);

class Todo {
    constructor(title, description, dueDate, priority, notes, labels) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.notes = notes;
        this.labels = labels;
    }
};

document.querySelector(".new-todo").addEventListener("click", () => {
    const select = document.querySelector("select#todo-project-dialog");
    select.textContent = "";
    for (let project in projects) {
        const projectOpt = document.createElement("option");
        projectOpt.textContent = project;
        projectOpt.value = project;
        select.appendChild(projectOpt);
    }
    document.querySelector("dialog.new-todo-dialog").showModal();
});

document.querySelector(".new-todo-dialog-bottom button[type=\"button\"]").addEventListener("click", () => {
    document.querySelector("dialog.new-todo-dialog").close();
});

document.querySelector(".new-todo-dialog-bottom button[type=\"submit\"]").addEventListener("click", (e) => {
    e.preventDefault();
    const dialog = document.querySelector("dialog.new-todo-dialog");
    projects[document.querySelector("select#todo-project-dialog").value].push(
        new Todo(document.querySelector("#title-input-dialog").value,
            document.querySelector("#desc-input-dialog").value,
            document.querySelector("#date-input-dialog").value,
            document.querySelector("#priority-input-dialog").value,
            document.querySelector("#notes-input-dialog").value,
            ""));
    displayController.drawTodos(displayController.getCurrentProject());
    dialog.close();
});

document.querySelector(".add-project").addEventListener("click", () => {
    document.querySelector("dialog.new-project-dialog").showModal();
});

document.querySelector(".new-project-dialog-bottom button[type=\"button\"]").addEventListener("click", () => {
    document.querySelector("dialog.new-project-dialog").close();
});

document.querySelector(".new-project-dialog-bottom button[type=\"submit\"]").addEventListener("click", (e) => {
    e.preventDefault();
    const dialog = document.querySelector("dialog.new-project-dialog");
    if (undefined == projects[document.querySelector("#new-project-name-input-dialog").value])
        projects[document.querySelector("#new-project-name-input-dialog").value] = [];
    displayController.drawTodos(document.querySelector("#new-project-name-input-dialog").value);
    displayController.drawProjectLinks();
    dialog.close();
});

displayController.drawProjectLinks();
