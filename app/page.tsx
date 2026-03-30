import AddTodo from "../components/ui/AddTodo";
import TodoList from "../components/ui/TodoList";
import TodosType from "../types/TodosType";

export default function Home() {

  return (
    <div>
      <main>
        <AddTodo />
        <TodoList />
      </main>
    </div>
  );
}
