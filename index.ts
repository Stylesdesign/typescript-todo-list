interface TodoItem {
  id: number;
  task: string;
  completed: boolean;
  dueDate: Date;
}

class TodoList {

  private todos: TodoItem[] = [];

  addTodo(task: string, dueDate: Date): void {

    const newTodo: TodoItem = {
      id: this.todos.length + 1,
      task: task,
      completed: false,
      dueDate: dueDate
    };

    this.todos.push(newTodo);

  }

  completeTodo(id: number): void {

  const todo = this.todos.find(todo => todo.id === id);

  if (todo) {
    todo.completed = true;
    console.log(`Todo ${id} completed`);
  } else {
    console.log("Todo not found");
  }

}

removeTodo(id: number): void {

  this.todos = this.todos.filter(
    todo => todo.id !== id
  );

  console.log(`Todo ${id} removed`);

}

updateTodo(id: number, newTask: string): void {

  const todo = this.todos.find(
    todo => todo.id === id
  );

  if (todo) {

    todo.task = newTask;

    console.log(`Todo ${id} updated`);

  } else {

    console.log("Todo not found");

  }

}

filterTodos(completed: boolean): TodoItem[] {

  return this.todos.filter(
    todo => todo.completed === completed
  );

}

clearCompletedTodos(): void {

  this.todos = this.todos.filter(
    todo => !todo.completed
  );

  console.log("Completed todos cleared");

}

  listTodos(): TodoItem[] {
    return this.todos;
  }

}

const todoList = new TodoList();

todoList.addTodo(
  "Learn TypeScript",
  new Date("2025-08-10")
);

todoList.completeTodo(1);


todoList.removeTodo(1);

todoList.addTodo(
  "Old Task",
  new Date("2025-08-15")
);

todoList.updateTodo(1, "Updated Task");

console.log(todoList.listTodos());
todoList.addTodo(
  "Learn Interfaces",
  new Date("2025-08-20")
);

todoList.completeTodo(1);

console.log("Completed Todos:");
console.log(todoList.filterTodos(true));

console.log("Incomplete Todos:");
console.log(todoList.filterTodos(false));

todoList.clearCompletedTodos();

console.log("Remaining Todos:");
console.log(todoList.listTodos());