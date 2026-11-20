
interface TodoFormProps {
  todo: string;
  setTodo: (value: string) => void;
  addTodo: () => void;
}

export default function TodoForm({
  todo,
  setTodo,
  addTodo,
}: TodoFormProps) {
  return (
    <>
      <label
        htmlFor="new-todo"
        className="visually-hidden"
      >
        Lägg till en ny uppgift
      </label>

      <input
        id="new-todo"
        type="text"
        placeholder="Skriv en uppgift..."
        value={todo}
        onChange={(event) => setTodo(event.target.value)}
      />

      <button type="button" onClick={addTodo}>
        Lägg till
      </button>
    </>
  );
}
