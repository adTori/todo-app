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

    expect(screen.getByRole("button", { name: "Ångra" })).toBeInTheDocument();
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
      name: /Ta bort/,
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


  it("should only show completed todos when the completed filter is selected", async () => {
    const user = userEvent.setup();

    render(<Home />);

    const input = screen.getByPlaceholderText("Skriv en uppgift...");

    await user.type(input, "Buy groceries");
    await user.click(screen.getByRole("button", { name: "Lägg till" }));

    await user.type(input, "Walk dog");
    await user.click(screen.getByRole("button", { name: "Lägg till" }));

    const completeButtons = screen.getAllByRole("button", {
      name: "Markera som klar",
    });

    await user.click(completeButtons[0]);

    await user.click(
      screen.getByRole("button", { name: "Avklarade" })
    );

    expect(screen.getByRole("button", { name: "Ångra" })).toBeInTheDocument();
    expect(screen.queryByText(/Walk dog/)).not.toBeInTheDocument();
  });


  it("should only show active todos when the active filter is selected", async () => {
    const user = userEvent.setup();

    render(<Home />);

    const input = screen.getByPlaceholderText("Skriv en uppgift...");

    await user.type(input, "Buy groceries");
    await user.click(screen.getByRole("button", { name: "Lägg till" }));

    await user.type(input, "Walk dog");
    await user.click(screen.getByRole("button", { name: "Lägg till" }));

    const completeButtons = screen.getAllByRole("button", {
      name: "Markera som klar",
    });

    await user.click(completeButtons[0]);

    await user.click(
      screen.getByRole("button", { name: "Ej avklarade" })
    );

    expect(screen.getByText(/Walk dog/)).toBeInTheDocument();
    expect(screen.queryByText(/Buy groceries/)).not.toBeInTheDocument();
  });


  it("should show all todos when the all filter is selected", async () => {
    const user = userEvent.setup();

    render(<Home />);

    const input = screen.getByPlaceholderText("Skriv en uppgift...");

    await user.type(input, "Buy groceries");
    await user.click(screen.getByRole("button", { name: "Lägg till" }));

    await user.type(input, "Walk dog");
    await user.click(screen.getByRole("button", { name: "Lägg till" }));

    await user.click(
      screen.getAllByRole("button", { name: "Markera som klar" })[0]
    );

    await user.click(
      screen.getByRole("button", { name: "Avklarade" })
    );

    await user.click(
      screen.getByRole("button", { name: "Alla" })
    );

    expect(screen.getByText(/Buy groceries/)).toBeInTheDocument();
    expect(screen.getByText(/Walk dog/)).toBeInTheDocument();
  });

  it("should show completed todos before active todos", async () => {
    const user = userEvent.setup();

    render(<Home />);

    const input = screen.getByPlaceholderText("Skriv en uppgift...");

    await user.type(input, "Buy groceries");
    await user.click(screen.getByRole("button", { name: "Lägg till" }));

    await user.type(input, "Walk dog");
    await user.click(screen.getByRole("button", { name: "Lägg till" }));

    await user.click(
      screen.getAllByRole("button", { name: "Markera som klar" })[1]
    );

    const todos = screen.getAllByRole("listitem");

    expect(todos[0]).toHaveTextContent("Walk dog");
    expect(todos[1]).toHaveTextContent("Buy groceries");
  });

  it("should have a search input", () => {
    render(<Home />);

    expect(
      screen.getByPlaceholderText("Sök efter uppgift...")
    ).toBeInTheDocument();
  });

  it("should filter todos based on the search text", async () => {
    const user = userEvent.setup();

    render(<Home />);

    const todoInput = screen.getByPlaceholderText("Skriv en uppgift...");

    await user.type(todoInput, "Buy groceries");
    await user.click(screen.getByRole("button", { name: "Lägg till" }));

    await user.type(todoInput, "Walk dog");
    await user.click(screen.getByRole("button", { name: "Lägg till" }));

    const searchInput = screen.getByPlaceholderText("Sök efter uppgift...");

    await user.type(searchInput, "Buy");

    expect(screen.getByText(/Buy groceries/)).toBeInTheDocument();
    expect(screen.queryByText(/Walk dog/)).not.toBeInTheDocument();
  });

  it("should have an edit button for each todo", async () => {
    const user = userEvent.setup();

    render(<Home />);

    const input = screen.getByPlaceholderText("Skriv en uppgift...");

    await user.type(input, "Buy groceries");
    await user.click(screen.getByRole("button", { name: "Lägg till" }));

    expect(
      screen.getByRole("button", { name: "Redigera Buy groceries" })
    ).toBeInTheDocument();
  });

  it("should show an input when the edit button is clicked", async () => {
    const user = userEvent.setup();

    render(<Home />);

    const todoInput = screen.getByPlaceholderText("Skriv en uppgift...");

    await user.type(todoInput, "Buy groceries");
    await user.click(screen.getByRole("button", { name: "Lägg till" }));

    await user.click(
      screen.getByRole("button", { name: "Redigera Buy groceries" })
    );

    expect(
      screen.getByRole("textbox", { name: "Redigera Buy groceries" })
    ).toBeInTheDocument();
  });

  it("should save the updated todo text", async () => {
    const user = userEvent.setup();

    render(<Home />);

    const todoInput = screen.getByPlaceholderText("Skriv en uppgift...");

    await user.type(todoInput, "Buy groceries");
    await user.click(screen.getByRole("button", { name: "Lägg till" }));

    await user.click(
      screen.getByRole("button", { name: "Redigera Buy groceries" })
    );

    const editInput = screen.getByRole("textbox", {
      name: "Redigera Buy groceries",
    });

    await user.clear(editInput);
    await user.type(editInput, "Buy milk");

    await user.click(screen.getByRole("button", { name: "Spara" }));

    expect(screen.getByText(/Buy milk/)).toBeInTheDocument();
    expect(screen.queryByText(/Buy groceries/)).not.toBeInTheDocument();
  });

  it("should cancel editing and keep the original todo text", async () => {
    const user = userEvent.setup();

    render(<Home />);

    const todoInput = screen.getByPlaceholderText("Skriv en uppgift...");

    await user.type(todoInput, "Buy groceries");
    await user.click(screen.getByRole("button", { name: "Lägg till" }));

    await user.click(
      screen.getByRole("button", { name: "Redigera Buy groceries" })
    );

    const editInput = screen.getByRole("textbox", {
      name: "Redigera Buy groceries",
    });

    await user.clear(editInput);
    await user.type(editInput, "Buy milk");

    await user.click(screen.getByRole("button", { name: "Avbryt" }));

    expect(screen.getByText(/Buy groceries/)).toBeInTheDocument();
    expect(screen.queryByText(/Buy milk/)).not.toBeInTheDocument();
  });

  it("should only show save and cancel buttons while editing", async () => {
    const user = userEvent.setup();

    render(<Home />);

    const todoInput = screen.getByPlaceholderText("Skriv en uppgift...");

    await user.type(todoInput, "Buy groceries");
    await user.click(screen.getByRole("button", { name: "Lägg till" }));

    expect(screen.queryByRole("button", { name: "Spara" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Avbryt" })).not.toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "Redigera Buy groceries" })
    );

    expect(screen.getByRole("button", { name: "Spara" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Avbryt" })).toBeInTheDocument();
  });

  it("should handle invalid data in localStorage", () => {
    localStorage.setItem("todos", "invalid json");

    expect(() => render(<Home />)).not.toThrow();

    expect(
      screen.getByRole("heading", { name: "Min Todo-app" })
    ).toBeInTheDocument();
  });

});