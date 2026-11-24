import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import TodoList from "./TodoList";

describe("TodoList", () => {
    it("should display all todos", () => {
        const todos = [
            {
                id: 1,
                text: "Buy groceries",
                completed: false,
            },
            {
                id: 2,
                text: "Walk the dog",
                completed: true,
            },
        ];

        render(
            <TodoList
                todos={todos}
                onToggle={() => {}}
                onRemove={() => {}}
                onUpdate={() => {}}
            />
        );

        expect(screen.getByText(/Buy groceries/)).toBeInTheDocument();
        expect(screen.getByText(/Walk the dog/)).toBeInTheDocument();
    });

    it("should display the correct number of todos", () => {
        const todos = [
            {
                id: 1,
                text: "Buy groceries",
                completed: false,
            },
            {
                id: 2,
                text: "Walk the dog",
                completed: true,
            },
            {
                id: 3,
                text: "Study React",
                completed: false,
            },
        ];

        render(
            <TodoList
                todos={todos}
                onToggle={() => {}}
                onRemove={() => {}}
                onUpdate={() => {}}
            />
        );

        expect(screen.getAllByRole("listitem")).toHaveLength(3);
    });
});
