"use client";

import { useState } from "react";
import AddTodo from "../components/ui/AddTodo";
import TodoList from "../components/ui/TodoList";
import TodosType from "../types/TodoType";

export default function Home() {
  const [todos, setTodos] = useState<TodosType[]>([
    { id: 1, todoText: "learn react" },
    { id: 2, todoText: "learn next.js" },
    { id: 3, todoText: "learn express.js" }
  ]);

  return (
    <div>
      <main>
        <AddTodo />
        <TodoList todos={todos}  />
      </main>
    </div>
  );
}
