import type { Todo } from "@/types/todo";
import { useState } from "react";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onRemove: (id: number) => void;
  onUpdate: (id: number, newText: string) => void;
}

export default function TodoItem({
  todo,
  onToggle,
  onRemove,
  onUpdate,
}: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(todo.text);

  return (
    <li>
      {isEditing ? (
        <input
          type="text"
          aria-label={`Redigera ${todo.text}`}
          value={editedText}
          onChange={(event) => setEditedText(event.target.value)}
        />
      ) : (
        <span className={todo.completed ? "todo-text completed" : "todo-text"}>
          {todo.text}
        </span>
      )}

      <label className="todo-checkbox">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          aria-label={`Markera ${todo.text} som klar`}
        />
        <span className="todo-checkbox-box"></span>
      </label>

      <button onClick={() => onToggle(todo.id)}>
        {todo.completed ? "Ångra" : "Markera som klar"}
      </button>

      {isEditing ? (
        <>
          <button
            onClick={() => {
              onUpdate(todo.id, editedText);
              setIsEditing(false);
            }}
          >
            Spara
          </button>

          <button
            onClick={() => {
              setEditedText(todo.text);
              setIsEditing(false);
            }}
          >
            Avbryt
          </button>
        </>
      ) : (
        <button
          aria-label={`Redigera ${todo.text}`}
          onClick={() => setIsEditing(true)}
        >
          Redigera
        </button>
      )}

      <button onClick={() => onRemove(todo.id)}>
        Ta bort
      </button>
    </li>
  );
}
