import "./styles.css"

const mainTodoLists = [];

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
    mainTodoLists.push(new Todo(document.querySelector("#title-input-dialog").value,
        document.querySelector("#title-input-dialog").value,
        document.querySelector("#desc-input-dialog").value,
        document.querySelector("#date-input-dialog").value,
        document.querySelector("#priority-input-dialog").value,
        document.querySelector("#notes-input-dialog").value,
        ""));
    dialog.close();
});