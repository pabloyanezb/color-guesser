import { render, screen, fireEvent } from "@testing-library/react";
import { Form } from "@/components/ui/Form";

describe("Form", () => {
  it("calls onSubmit on form submission", () => {
    const handleSubmit = jest.fn();
    render(
      <Form onSubmit={handleSubmit}>
        <button type="submit">Submit</button>
      </Form>,
    );

    fireEvent.click(screen.getByRole("button"));
    expect(handleSubmit).toHaveBeenCalledTimes(1);
  });

  it("renders children", () => {
    render(
      <Form onSubmit={() => {}}>
        <input />
      </Form>,
    );

    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  it("has noValidate attribute", () => {
    render(
      <Form onSubmit={() => {}}>
        <button type="submit">Submit</button>
      </Form>,
    );

    expect(screen.getByRole("button").closest("form")).toHaveAttribute("novalidate");
  });
});
