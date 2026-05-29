import { render, screen, fireEvent } from "@testing-library/react";
import { PlayerNameField } from "@/components/phases/shared/PlayerNameField";

describe("PlayerNameField", () => {
  it("displays activePlayerName in view mode", () => {
    render(<PlayerNameField activePlayerName="PAB" />);
    expect(screen.getByRole("textbox")).toHaveValue("PAB");
  });

  it("clicking enters edit mode", () => {
    render(<PlayerNameField activePlayerName="PAB" />);
    fireEvent.click(screen.getByRole("textbox"));

    const input = screen.getByRole("textbox");
    expect(input).not.toHaveAttribute("readOnly");
  });

  it("shows confirm button in edit mode when name is valid", () => {
    render(<PlayerNameField activePlayerName="P" />);
    fireEvent.click(screen.getByRole("textbox"));

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "ABC" } });

    expect(screen.getByText("✓")).toBeInTheDocument();
    expect(screen.getByText("✓").closest("button")).not.toHaveClass("pointer-events-none");
  });

  it("hides confirm button in edit mode when name is too short", () => {
    render(<PlayerNameField activePlayerName="" />);
    fireEvent.click(screen.getByRole("textbox"));

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "A" } });

    expect(screen.getByText("✓")).toBeInTheDocument();
    expect(screen.getByText("✓").closest("button")).toHaveClass("pointer-events-none");
  });

  it("calls onChangePlayerName on valid submit", () => {
    const handleChange = jest.fn();
    render(<PlayerNameField activePlayerName="P" onChangePlayerName={handleChange} />);
    fireEvent.click(screen.getByRole("textbox"));

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "ABC" } });

    fireEvent.click(screen.getByText("✓"));
    expect(handleChange).toHaveBeenCalledWith("ABC");
  });

  it("does not call onChangePlayerName when submitted with error", () => {
    const handleChange = jest.fn();
    render(<PlayerNameField activePlayerName="P" onChangePlayerName={handleChange} />);
    fireEvent.click(screen.getByRole("textbox"));

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "A" } });

    fireEvent.click(screen.getByText("✓"));
    expect(handleChange).not.toHaveBeenCalled();
  });
});
