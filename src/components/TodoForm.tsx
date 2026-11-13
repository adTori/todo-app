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
      <input
        type="text"
        placeholder="Skriv en uppgift..."
        value={todo}
        onChange={(event) => setTodo(event.target.value)}
      />

      <button onClick={addTodo}>
        Lägg till
      </button>
    </>
  );
}