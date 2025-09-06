import { render, screen, fireEvent } from "@testing-library/react";
import { act } from "react-dom/test-utils";
import Counter from "./Counter";

test("increments counter after async call", async () => {
  render(<Counter />);

  // Click button
  fireEvent.click(screen.getByText("Increment"));

  // Wait for async update
  await act(async () => {
    await new Promise(resolve => setTimeout(resolve, 600)); // longer than 500ms
  });

  // Assert updated UI
  expect(screen.getByText("Count: 1")).toBeInTheDocument();
});
