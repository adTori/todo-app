import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Home page", () => {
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
});