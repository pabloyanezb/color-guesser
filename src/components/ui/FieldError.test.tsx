import { render, screen } from "@testing-library/react";
import { FieldError } from "@/components/ui/FieldError";

describe("FieldError", () => {
  it("shows message when show is true", () => {
    render(<FieldError show={true} message="Error!" />);
    expect(screen.getByText("Error!")).toBeInTheDocument();
    expect(screen.getByText("Error!")).toHaveClass("opacity-100");
  });

  it("hides when show is false", () => {
    render(<FieldError show={false} message="Error!" />);
    expect(screen.getByText("Error!")).toHaveClass("opacity-0");
  });

  it("displays default message when message is not provided", () => {
    render(<FieldError show={true} />);
    expect(
      screen.getByText("Name required (3-4 letters or numbers)"),
    ).toBeInTheDocument();
  });

  it("applies custom className", () => {
    render(
      <FieldError
        show={true}
        message="Error!"
        className="custom"
      />,
    );
    expect(screen.getByText("Error!")).toHaveClass("custom");
  });
});
