
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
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
        onUpdate={() => {}}
      />
    );

    expect(screen.getByText(/Buy groceries/)).toBeInTheDocument();
  });

  it("should display the correct button when the todo is not completed", () => {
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
        onUpdate={() => {}}
      />
    );

    expect(
      screen.getByRole("button", { name: "Markera som klar" })
    ).toBeInTheDocument();
  });

  it("should display the correct button when the todo is completed", () => {
    const todo = {
      id: 1,
      text: "Buy groceries",
      completed: true,
    };

    render(
      <TodoItem
        todo={todo}
        onToggle={() => {}}
        onRemove={() => {}}
        onUpdate={() => {}}
      />
    );

    expect(
      screen.getByRole("button", { name: "Ångra" })
    ).toBeInTheDocument();
  });

  it("should display a remove button", () => {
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
        onUpdate={() => {}}
      />
    );

    expect(
      screen.getByRole("button", { name: "Ta bort Buy groceries" })
    ).toBeInTheDocument();
  });

  it("should call onToggle when the complete button is clicked", async () => {
    const todo = {
      id: 1,
      text: "Buy groceries",
      completed: false,
    };

    const onToggle = vi.fn();
    const user = userEvent.setup();

    render(
      <TodoItem
        todo={todo}
        onToggle={onToggle}
        onRemove={() => {}}
        onUpdate={() => {}}
      />
    );

    await user.click(
      screen.getByRole("button", { name: "Markera som klar" })
    );

    expect(onToggle).toHaveBeenCalledWith(1);
  });

  it("should call onRemove when the remove button is clicked", async () => {
    const todo = {
      id: 1,
      text: "Buy groceries",
      completed: false,
    };

    const onRemove = vi.fn();
    const user = userEvent.setup();

    render(
      <TodoItem
        todo={todo}
        onToggle={() => {}}
        onRemove={onRemove}
        onUpdate={() => {}}
      />
    );

    await user.click(
      screen.getByRole("button", { name: "Ta bort Buy groceries" })
    );

    expect(onRemove).toHaveBeenCalledWith(1);
  });
});
