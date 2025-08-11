import "./styles.css"

let projects = { "Main": [] };

const storageController = (function (storage) {
    const pushStorage = function () {
        storage.setItem("projects", JSON.stringify(projects));
    }

    const pullStorage = function () {
        projects = JSON.parse(storage.getItem("projects"));
    }

    if (JSON.parse(storage.getItem("projects")) instanceof Object) {
        pullStorage();
    }
    else {
        pushStorage();
    }

    return { pushStorage, pullStorage };
})(localStorage);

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
        doneButton.classList.add(`priority-${todo.priority}`);
        todoDiv.dataset.project = project;
        todoDiv.dataset.index = todoNum;
        doneButton.addEventListener("click", (e) => {
            e.preventDefault();
            projects[project].splice(todoNum, 1);
            storageController.pushStorage();
            drawTodos(currentProject);
            e.stopPropagation();
        });
        todoDiv.addEventListener("click", (e) => {
            e.preventDefault();
            drawRenameDialog(project, todoNum);
            e.stopPropagation();
        });
        doc.querySelector(".main-todos-area").appendChild(todoDiv);
    }

    const drawProjectLinks = function () {
        const sidebarArea = doc.querySelector('.sidebar-projects');
        sidebarArea.textContent = "";
        for (let project in projects) {
            const projectRow = doc.createElement("div");
            projectRow.classList.add("project-row");
            const projectTitle = doc.createElement('button');
            projectTitle.classList.add("project-title");
            projectTitle.textContent = project;
            projectTitle.addEventListener("click", (e) => {
                e.preventDefault();
                doc.querySelectorAll(".project-title").forEach((i) => {
                    i.classList.remove("current-project");
                    if (i.textContent == project)
                        i.classList.add("current-project");
                });
                drawTodos(project);
                e.stopPropagation();
            });
            const deleteButton = doc.createElement("button");
            deleteButton.classList.add("project-delete-button");
            deleteButton.textContent = "Delete";
            deleteButton.addEventListener("click", (e) => {
                e.preventDefault();
                if (project == "Main") {
                    e.stopPropagation();
                    return;
                }
                delete projects[project];
                storageController.pushStorage();
                if (currentProject == project)
                    drawTodos("Main");
                drawProjectLinks();
                e.stopPropagation();
            })
            if (project == currentProject)
                projectTitle.classList.add("current-project");
            projectRow.appendChild(projectTitle);
            projectRow.appendChild(deleteButton);
            sidebarArea.appendChild(projectRow);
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

    const drawRenameDialog = function (project, index) {
        const todo = projects[project][index];
        doc.querySelectorAll(".rename-dialog-priority option").forEach((element) => { element.removeAttribute("selected") });
        doc.querySelector(`#rename-dialog-priority option:nth-child(${todo.priority})`).setAttribute("selected", "");
        doc.querySelector(".todo-dialog-project").textContent = currentProject;
        doc.querySelector("#rename-dialog-title").value = todo.title;
        doc.querySelector("#rename-dialog-desc").value = todo.description;
        doc.querySelector("#rename-dialog-date").value = todo.dueDate;
        var dialog = doc.querySelector("dialog.todo-dialog");
        dialog.dataset.project = project;
        dialog.dataset.index = index;
        dialog.showModal();
    }

    const applyRenameDialog = function (e) {
        e.preventDefault();
        var dialog = doc.querySelector("dialog.todo-dialog");
        const todo = projects[dialog.dataset.project][dialog.dataset.index];
        todo.title = doc.querySelector("#rename-dialog-title").value;
        todo.description = doc.querySelector("#rename-dialog-desc").value;
        todo.dueDate = doc.querySelector("#rename-dialog-date").value;
        todo.priority = doc.querySelector("#rename-dialog-priority").value;
        storageController.pushStorage();
        drawTodos(currentProject);
        doc.querySelector("dialog.todo-dialog").close();
        e.stopPropagation();
    }

    return { drawTodos, drawProjectLinks, getCurrentProject, drawRenameDialog, applyRenameDialog };
})(document);

class Todo {
    constructor(title, description, dueDate, priority) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
    }
};

document.querySelector(".new-todo").addEventListener("click", (e) => {
    e.preventDefault();
    const select = document.querySelector("select#todo-project-dialog");
    select.textContent = "";
    for (let project in projects) {
        const projectOpt = document.createElement("option");
        projectOpt.textContent = project;
        projectOpt.value = project;
        select.appendChild(projectOpt);
    }
    document.querySelector("dialog.new-todo-dialog").showModal();
    e.stopPropagation();
});

document.querySelector(".new-todo-dialog-bottom button[type=\"button\"]").addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelector("dialog.new-todo-dialog").close();
    e.stopPropagation();
});

document.querySelector(".new-todo-dialog-bottom button[type=\"submit\"]").addEventListener("click", (e) => {
    e.preventDefault();
    const dialog = document.querySelector("dialog.new-todo-dialog");
    projects[document.querySelector("select#todo-project-dialog").value].push(
        new Todo(document.querySelector("#title-input-dialog").value,
            document.querySelector("#desc-input-dialog").value,
            document.querySelector("#date-input-dialog").value,
            document.querySelector("#priority-input-dialog").value
        ));
    storageController.pushStorage();
    displayController.drawTodos(displayController.getCurrentProject());
    dialog.close();
    e.stopPropagation();
});

document.querySelector(".add-project").addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelector("dialog.new-project-dialog").showModal();
    e.stopPropagation();
});

document.querySelector(".new-project-dialog-bottom button[type=\"button\"]").addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelector("dialog.new-project-dialog").close();
    e.stopPropagation();
});

document.querySelector(".new-project-dialog-bottom button[type=\"submit\"]").addEventListener("click", (e) => {
    e.preventDefault();
    const dialog = document.querySelector("dialog.new-project-dialog");
    if (undefined == projects[document.querySelector("#new-project-name-input-dialog").value])
        projects[document.querySelector("#new-project-name-input-dialog").value] = [];
    storageController.pushStorage();
    displayController.drawTodos(document.querySelector("#new-project-name-input-dialog").value);
    displayController.drawProjectLinks();
    dialog.close();
    e.stopPropagation();
});

displayController.drawProjectLinks();

displayController.drawTodos("Main");

document.querySelector(".project-title").classList.add("current-project");
document.querySelector(".todo-dialog-close").addEventListener("click", displayController.applyRenameDialog);
