import "./styles.css"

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