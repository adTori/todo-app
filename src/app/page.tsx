"use client";

import { useState, useEffect } from "react";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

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
          ? {...todo, completed: !todo.completed}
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

      <input
        type="text"
        placeholder="Skriv en uppgift..."
        value={todo}
        onChange={(event) => setTodo(event.target.value)}
      />

      <button onClick={addTodo}>
      Lägg till
      </button>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text} - {todo.completed ? "Klar" : "Inte klar"}

            <button onClick={() => completeTodo(todo.id)}>
              {todo.completed ? "Ångra" : "Markera som klar"}
            </button>

            <button onClick={() => removeTodo(todo.id)}>
              Ta bort
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}