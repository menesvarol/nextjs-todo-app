import TodosType from "@/types/TodoType";

type TodoListProps = {
  todos: TodosType[];
};

function TodoList({ todos }: TodoListProps) {
  return (
    <ul>
      {todos.map((todo: TodosType) => {
        return (
          <li key={todo.id}>
            <span>id: {todo.id}</span>
            <p>{todo.todoText}</p>
          </li>
        );
      })}
    </ul>
  );
}

export default TodoList;
