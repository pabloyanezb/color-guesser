import { forwardRef } from "react";
import { clsx } from "clsx";

interface TextInputProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "onChange" | "value"
  > {
  value: string;
  onChange: (value: string) => void;
  transform?: (value: string) => string;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  ({ value, onChange, transform, className, ...props }, ref) => {
    return (
      <input
        type="text"
        value={value}
        onChange={(e) =>
          onChange(transform ? transform(e.target.value) : e.target.value)
        }
        className={clsx("outline-none", className)}
        autoComplete="off"
        ref={ref}
        {...props}
      />
    );
  },
);

TextInput.displayName = "TextInput";
