import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import Home from "./page";

describe("Home page", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("should allow the user to add a todo", async () => {

    const user = userEvent.setup();

    render(<Home />);

    await user.type(
      screen.getByPlaceholderText("Skriv en uppgift..."),
      "Buy groceries"
    );

    await user.click(
      screen.getByRole("button", { name: "Lägg till" })
    );

    expect(screen.getByText(/Buy groceries/)).toBeInTheDocument();

  });

  it("should allow the user to mark a todo as completed", async () => {
    const user = userEvent.setup();

    render(<Home />);

    await user.type(
      screen.getByPlaceholderText("Skriv en uppgift..."),
      "Buy groceries"
    );

    await user.click(
      screen.getByRole("button", { name: "Lägg till" })
    );

    await user.click(
      screen.getAllByRole("button", { name: "Markera som klar" })[0]
    );

    expect(screen.getByText(/Buy groceries - Klar/)).toBeInTheDocument();
  });

  it("should allow the user to remove a todo", async () => {
    const user = userEvent.setup();

    render(<Home />);

    await user.type(
      screen.getByPlaceholderText("Skriv en uppgift..."),
      "Buy groceries"
    );

    await user.click(
      screen.getByRole("button", { name: "Lägg till" })
    );

    const removeButtons = screen.getAllByRole("button", {
      name: "Ta bort",
    });

    await user.click(removeButtons[removeButtons.length - 1]);

    expect(screen.queryByText(/Buy groceries/)).not.toBeInTheDocument();
  });

  it("should not allow the user to add an empty todo", async () => {
    const user = userEvent.setup();

    render(<Home />);

    await user.click(
      screen.getByRole("button", { name: "Lägg till" })
    );

    expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
  });

  it("should load todos from localStorage", () => {
    const savedTodos = [
      {
        id: 1,
        text: "Buy groceries",
        completed: false,
      },
    ];

    localStorage.setItem("todos", JSON.stringify(savedTodos));

    render(<Home />);

    expect(screen.getByText(/Buy groceries/)).toBeInTheDocument();
  });

  it("should save todos to localStorage", async () => {
    const user = userEvent.setup();

    render(<Home />);

    await user.type(
      screen.getByPlaceholderText("Skriv en uppgift..."),
      "Buy groceries"
    );

    await user.click(
      screen.getByRole("button", { name: "Lägg till" })
    );

    const savedTodos = JSON.parse(
      localStorage.getItem("todos") || "[]"
    );

    expect(savedTodos).toHaveLength(1);
    expect(savedTodos[0].text).toBe("Buy groceries");
  });
});