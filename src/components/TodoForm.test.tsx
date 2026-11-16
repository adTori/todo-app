import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import TodoForm from "./TodoForm";
import { useState } from "react";

describe("TodoForm", () => {
    it("should display the input field", () => {
        render(
            <TodoForm
                todo=""
                setTodo={() => { }}
                addTodo={() => { }}
            />
        );

        expect(
            screen.getByPlaceholderText("Skriv en uppgift...")
        ).toBeInTheDocument();
    });

    it("should call setTodo when the user types", async () => {
        const setTodo = vi.fn();
        const user = userEvent.setup();

        function TestForm() {
            const [todo, setTodoState] = useState("");

            return (
                <TodoForm
                    todo={todo}
                    setTodo={(value) => {
                        setTodo(value);
                        setTodoState(value);
                    }}
                    addTodo={() => { }}
                />
            );
        }

        render(<TestForm />);

        await user.type(
            screen.getByPlaceholderText("Skriv en uppgift..."),
            "Buy groceries"
        );

        expect(setTodo).toHaveBeenLastCalledWith("Buy groceries");
    });

    it("should call addTodo when the add button is clicked", async () => {
        const addTodo = vi.fn();
        const user = userEvent.setup();

        render(
            <TodoForm
                todo="Buy groceries"
                setTodo={() => { }}
                addTodo={addTodo}
            />
        );

        await user.click(
            screen.getByRole("button", { name: "Lägg till" })
        );

        expect(addTodo).toHaveBeenCalled();
    });

});