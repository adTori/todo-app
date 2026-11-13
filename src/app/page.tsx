"use client";

import { useState, useEffect } from "react";
import TodoForm from "@/components/TodoForm";
import TodoList from "@/components/TodoList";
import type { Todo } from "@/types/todo";

export default function Home() {
  const [todo, setTodo] = useState("");

  const [todos, setTodos] = useState<Todo[]>([]);

  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedTodos = localStorage.getItem("todos");

    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }

    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) {
      return;
    }

    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos, isLoaded]);

  function addTodo() {
    if (todo.trim() === "") {
      return;
    }

    const newTodo: Todo = {
      id: Date.now(),
      text: todo,
      completed: false,
    };

    setTodos(todos.concat(newTodo));
    setTodo("");
  }

  function completeTodo(id: number) {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
        )
    );
  }

  function removeTodo(id: number) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  return (
    <main>
      <h1>Min Todo-app</h1>

      <TodoForm
        todo={todo}
        setTodo={setTodo}
        addTodo={addTodo}
      />

      <TodoList
        todos={todos}
        onToggle={completeTodo}
        onRemove={removeTodo}
      />
    </main>
  );
}