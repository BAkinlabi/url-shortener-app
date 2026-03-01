import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { ErrorMessage } from "./ErrorMessage";

describe("ErrorMessage", () => {
  it("renders error message correctly", () => {
    render(<ErrorMessage message="Test error message" />);

    expect(screen.getByText("Test error message")).toBeInTheDocument();
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });

  it("calls onClose when close button is clicked", () => {
    const mockOnClose = jest.fn();
    render(<ErrorMessage message="Test error" onClose={mockOnClose} />);

    const closeButton = screen.getByRole("button", {
      name: /close error message/i,
    });
    fireEvent.click(closeButton);

    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it("does not render close button when onClose is not provided", () => {
    render(<ErrorMessage message="Test error" />);

    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
