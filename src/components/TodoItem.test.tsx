import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import TodoItem from "./TodoItem";

describe("TodoItem", () => {
  it("should display the todo text", () => {
    const todo = {
      id: 1,
      text: "Buy groceries",
      completed: false,
    };

    render(
      <TodoItem
        todo={todo}
        onToggle={() => {}}
        onRemove={() => {}}
      />
    );

    expect(screen.getByText(/Buy groceries/)).toBeInTheDocument();
  });
});