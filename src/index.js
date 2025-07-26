import "./styles.css"

const projects = [{ title: "Main", array: [] }];

const displayController = (function (doc) {
    const drawTodo = function (todoNum) {
        const todo = projects[0].array[todoNum]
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
            projects[0].array.splice(todoNum, 1);
            todoDiv.remove();
        });
        doc.querySelector(".main-todos-area").appendChild(todoDiv);
    }

    const drawTodos = function () {
        doc.querySelector(".main-todos-area").textContent = "";
        for (let i = 0; i < projects[0].array.length; ++i)
            drawTodo(i);
    }
    return { drawTodos };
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
    document.querySelector("dialog.new-todo-dialog").showModal();
});

document.querySelector(".new-todo-dialog-bottom button[type=\"button\"]").addEventListener("click", () => {
    document.querySelector("dialog.new-todo-dialog").close();
});

document.querySelector(".new-todo-dialog-bottom button[type=\"submit\"]").addEventListener("click", (e) => {
    e.preventDefault();
    const dialog = document.querySelector("dialog.new-todo-dialog");
    projects[0].array.push(new Todo(document.querySelector("#title-input-dialog").value,
        document.querySelector("#desc-input-dialog").value,
        document.querySelector("#date-input-dialog").value,
        document.querySelector("#priority-input-dialog").value,
        document.querySelector("#notes-input-dialog").value,
        ""));
    displayController.drawTodos();
    dialog.close();
});