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

  function handleSave() {
    const trimmedText = editedText.trim();

    if (trimmedText === "") {
      return;
    }

    onUpdate(todo.id, trimmedText);
    setIsEditing(false);
  }

  function handleCancel() {
    setEditedText(todo.text);
    setIsEditing(false);
  }

  return (
    <li>
      {isEditing ? (
        <div className="todo-edit-wrapper">
          <label htmlFor={`edit-todo-${todo.id}`}>
            Redigera {todo.text}
          </label>

          <input
            id={`edit-todo-${todo.id}`}
            className="todo-edit-input"
            type="text"
            value={editedText}
            onChange={(event) => setEditedText(event.target.value)}
            autoFocus
          />

          <span className="todo-edit-hint">
            Skriv din ändring här
          </span>

          <div className="todo-edit-actions">
            <button onClick={handleSave} disabled={!editedText.trim()}>
              Spara
            </button>
            <button onClick={handleCancel}>Avbryt</button>
          </div>
        </div>
      ) : (
        <>
          <span className={todo.completed ? "todo-text completed" : "todo-text"}>
            {todo.text}
          </span>

          <label className="todo-checkbox">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => onToggle(todo.id)}
              aria-label={`Markera ${todo.text} som klar`}
            />
            <span className="todo-checkbox-box"></span>
          </label>

          <div className="todo-actions">
            <button onClick={() => onToggle(todo.id)}>
              {todo.completed ? "Ångra" : "Klarmarkera"}
            </button>

            <button
              aria-label={`Redigera ${todo.text}`}
              onClick={() => {
                setEditedText(todo.text);
                setIsEditing(true);
              }}
            >
              Redigera
            </button>

            <button
              aria-label={`Ta bort ${todo.text}`}
              onClick={() => onRemove(todo.id)}
            >
              Ta bort
            </button>
          </div>
        </>
      )}
    </li>
  );
}
