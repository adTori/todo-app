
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
      screen.getByRole("button", { name: "Klarmarkera" })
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
      screen.getByRole("button", { name: "Klarmarkera" })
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

  it("should not allow saving an empty todo", async () => {
    const todo = {
      id: 1,
      text: "Buy groceries",
      completed: false,
    };

    const onUpdate = vi.fn();
    const user = userEvent.setup();

    render(
      <TodoItem
        todo={todo}
        onToggle={() => {}}
        onRemove={() => {}}
        onUpdate={onUpdate}
      />
    );

    await user.click(
      screen.getByRole("button", { name: "Redigera Buy groceries" })
    );

    const input = screen.getByRole("textbox", {
      name: "Redigera Buy groceries",
    });

    await user.clear(input);

    expect(screen.getByRole("button", { name: "Spara" })).toBeDisabled();
    expect(onUpdate).not.toHaveBeenCalled();
  });

  it("should not allow saving a todo containing only spaces", async () => {
    const todo = {
      id: 1,
      text: "Buy groceries",
      completed: false,
    };

    const onUpdate = vi.fn();
    const user = userEvent.setup();

    render(
      <TodoItem
        todo={todo}
        onToggle={() => {}}
        onRemove={() => {}}
        onUpdate={onUpdate}
      />
    );

    await user.click(
      screen.getByRole("button", { name: "Redigera Buy groceries" })
    );

    const input = screen.getByRole("textbox", {
      name: "Redigera Buy groceries",
    });

    await user.clear(input);
    await user.type(input, "   ");

    expect(screen.getByRole("button", { name: "Spara" })).toBeDisabled();
    expect(onUpdate).not.toHaveBeenCalled();
  });

  it("should save an edited todo with trimmed text", async () => {
    const todo = {
      id: 1,
      text: "Buy groceries",
      completed: false,
    };

    const onUpdate = vi.fn();
    const user = userEvent.setup();

    render(
      <TodoItem
        todo={todo}
        onToggle={() => {}}
        onRemove={() => {}}
        onUpdate={onUpdate}
      />
    );

    await user.click(
      screen.getByRole("button", { name: "Redigera Buy groceries" })
    );

    const input = screen.getByRole("textbox", {
      name: "Redigera Buy groceries",
    });

    await user.clear(input);
    await user.type(input, "  Buy milk  ");

    await user.click(screen.getByRole("button", { name: "Spara" }));

    expect(onUpdate).toHaveBeenCalledWith(1, "Buy milk");
  });
});
