import { render, screen, fireEvent } from "@testing-library/react";
import { TextInput } from "@/components/ui/TextInput";

describe("TextInput", () => {
  it("renders input with value", () => {
    render(<TextInput value="hello" onChange={() => {}} />);
    expect(screen.getByRole("textbox")).toHaveValue("hello");
  });

  it("calls onChange with transformed value when transform is provided", () => {
    const handleChange = jest.fn();
    render(
      <TextInput
        value=""
        onChange={handleChange}
        transform={(v) => v.toUpperCase()}
      />,
    );

    fireEvent.change(screen.getByRole("textbox"), { target: { value: "abc" } });
    expect(handleChange).toHaveBeenCalledWith("ABC");
  });

  it("calls onChange with raw value when no transform", () => {
    const handleChange = jest.fn();
    render(<TextInput value="" onChange={handleChange} />);

    fireEvent.change(screen.getByRole("textbox"), { target: { value: "abc" } });
    expect(handleChange).toHaveBeenCalledWith("abc");
  });

  it("renders label when label prop is provided", () => {
    render(
      <TextInput
        value=""
        onChange={() => {}}
        label="Name"
      />,
    );
    expect(screen.getByText("Name")).toBeInTheDocument();
  });

  it("renders prefix when prefix prop is provided", () => {
    render(<TextInput
      value=""
      onChange={() => {}}
      prefix="Player: "
    />);
    expect(screen.getByText("Player:")).toBeInTheDocument();
  });

  it("shows FieldError when showError is true", () => {
    render(
      <TextInput
        value=""
        onChange={() => {}}
        showError={true}
        error="Error message"
      />,
    );
    expect(screen.getByText("Error message")).toBeInTheDocument();
    expect(screen.getByText("Error message")).toHaveClass("opacity-100");
  });

  it("hides FieldError when showError is false", () => {
    render(
      <TextInput
        value=""
        onChange={() => {}}
        showError={false}
        error="Error message"
      />,
    );
    expect(screen.getByText("Error message")).toHaveClass("opacity-0");
  });

  it("forwards ref via inputRef", () => {
    const ref: React.RefObject<HTMLInputElement | null> = { current: null };
    render(<TextInput
      value=""
      onChange={() => {}}
      inputRef={ref}
    />);
    expect(ref.current).toBe(screen.getByRole("textbox"));
  });

  it("applies readOnly prop to input", () => {
    render(<TextInput
      value="test"
      onChange={() => {}}
      readOnly
    />);
    expect(screen.getByRole("textbox")).toHaveAttribute("readOnly");
  });

  it("applies name prop to input", () => {
    render(<TextInput
      value=""
      onChange={() => {}}
      name="start-player"
    />);
    expect(screen.getByRole("textbox")).toHaveAttribute("name", "start-player");
  });
});
