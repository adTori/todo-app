
"use client";

import { useState, useEffect } from "react";
import TodoForm from "@/components/TodoForm";
import TodoList from "@/components/TodoList";
import type { Todo } from "@/types/todo";

export default function Home() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<"all" | "completed" | "active">("all");
  const [isLoaded, setIsLoaded] = useState(false);
  const [searchText, setSearchText] = useState("");

  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [isThemeLoaded, setIsThemeLoaded] = useState(false);

  useEffect(() => {
    const savedTodos = localStorage.getItem("todos");

    if (savedTodos) {
      try {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setTodos(JSON.parse(savedTodos));
      } catch {
        setTodos([]);
      }
    }

    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) {
      return;
    }

    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos, isLoaded]);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTheme("dark");
    }

    setIsThemeLoaded(true);
  }, []);

  useEffect(() => {
    if (!isThemeLoaded) {
      return;
    }

    localStorage.setItem("theme", theme);

    document.documentElement.classList.toggle(
      "dark",
      theme === "dark"
    );
  }, [theme, isThemeLoaded]);

  const filteredTodos = todos
    .filter((todo) => {
      if (filter === "completed") {
        return todo.completed;
      }

      if (filter === "active") {
        return !todo.completed;
      }

      return true;
    })
    .filter((todo) =>
      todo.text.toLowerCase().includes(searchText.toLowerCase())
    )
    .sort((a, b) => Number(b.completed) - Number(a.completed));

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
    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  }

  function removeTodo(id: number) {
    setTodos((previousTodos) =>
      previousTodos.filter((todo) => todo.id !== id)
    );
  }

  function updateTodo(id: number, newText: string) {
    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  }

  return (
    <>
      <main>
        <div className="app-header">
          <h1>ToriDo</h1>

          <p className="app-subtitle">
            Din att-göra-lista för vardagen.
          </p>

          <button
            type="button"
            className="theme-toggle"
            onClick={() =>
              setTheme((currentTheme) =>
                currentTheme === "light" ? "dark" : "light"
              )
            }
            aria-label={
              theme === "light"
                ? "Aktivera mörkt läge"
                : "Aktivera ljust läge"
            }
          >
            {theme === "light" ? "🌙 Mörkt läge" : "☀️ Ljust läge"}
          </button>
        </div>

        <TodoForm
          todo={todo}
          setTodo={setTodo}
          addTodo={addTodo}
        />

        <div className="todo-search">
          <label htmlFor="todo-search">
            Sök bland dina uppgifter
          </label>

          <input
            id="todo-search"
            type="text"
            placeholder="Sök efter uppgift..."
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />
        </div>

        <fieldset className="todo-filters">
          <legend>Filtrera uppgifter</legend>

          <button
            className={filter === "all" ? "filter-button active" : "filter-button"}
            onClick={() => setFilter("all")}
          >
            Alla
          </button>

          <button
            className={filter === "completed" ? "filter-button active" : "filter-button"}
            onClick={() => setFilter("completed")}
          >
            Avklarade
          </button>

          <button
            className={filter === "active" ? "filter-button active" : "filter-button"}
            onClick={() => setFilter("active")}
          >
            Ej avklarade
          </button>
        </fieldset>

        <TodoList
          todos={filteredTodos}
          onToggle={completeTodo}
          onRemove={removeTodo}
          onUpdate={updateTodo}
        />
      </main>

      <footer className="app-footer">
        <p>
          Skapad av{" "}
          <a
            href="https://github.com/adTori"
            target="_blank"
            rel="noopener noreferrer"
          >
            Victoria Friberg
          </a>{" "}
          · 2026
        </p>
      </footer>
    </>
  );
}
