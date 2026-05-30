import { render, screen, fireEvent } from "@testing-library/react";
import { SaveScoreForm } from "@/components/phases/shared/SaveScoreForm";

describe("SaveScoreForm", () => {
  it("renders label and input", () => {
    render(
      <SaveScoreForm
        playerTag=""
        onPlayerTagChange={() => {}}
        onSave={() => {}}
        onSkip={() => {}}
        showError={false}
      />,
    );
    expect(screen.getByText("Save your score?")).toBeInTheDocument();
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  it("calls onPlayerTagChange on input change", () => {
    const handleChange = jest.fn();
    render(
      <SaveScoreForm
        playerTag=""
        onPlayerTagChange={handleChange}
        onSave={() => {}}
        onSkip={() => {}}
        showError={false}
      />,
    );

    fireEvent.change(screen.getByRole("textbox"), { target: { value: "PAB" } });
    expect(handleChange).toHaveBeenCalled();
  });

  it("calls onSave when submit button is clicked", () => {
    const handleSave = jest.fn();
    render(
      <SaveScoreForm
        playerTag="PAB"
        onPlayerTagChange={() => {}}
        onSave={handleSave}
        onSkip={() => {}}
        showError={false}
      />,
    );

    fireEvent.click(screen.getByText("✓"));
    expect(handleSave).toHaveBeenCalledTimes(1);
  });

  it("calls onSkip when skip button is clicked", () => {
    const handleSkip = jest.fn();
    render(
      <SaveScoreForm
        playerTag="PAB"
        onPlayerTagChange={() => {}}
        onSave={() => {}}
        onSkip={handleSkip}
        showError={false}
      />,
    );

    fireEvent.click(screen.getByText("✕"));
    expect(handleSkip).toHaveBeenCalledTimes(1);
  });

  it("disables buttons when disabled prop is true", () => {
    render(
      <SaveScoreForm
        playerTag="PAB"
        onPlayerTagChange={() => {}}
        onSave={() => {}}
        onSkip={() => {}}
        showError={false}
        disabled={true}
      />,
    );

    const buttons = screen.getAllByRole("button");
    buttons.forEach((button) => {
      expect(button).toHaveAttribute("disabled");
    });
  });
});
