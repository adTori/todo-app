import type { Todo } from "@/types/todo";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onRemove: (id: number) => void;
}

export default function TodoItem({
  todo,
  onToggle,
  onRemove,
}: TodoItemProps) {
  return (
    <li>
      {todo.text} - {todo.completed ? "Klar" : "Inte klar"}

      <button onClick={() => onToggle(todo.id)}>
        {todo.completed ? "Ångra" : "Markera som klar"}
      </button>

      <button onClick={() => onRemove(todo.id)}>
        Ta bort
      </button>
    </li>
  );
}