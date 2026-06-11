import { clsx } from "clsx";
import { FieldError } from "@/components/ui/FieldError";

interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
  transform?: (value: string) => string;
  prefix?: string;
  label?: string;
  error?: string;
  showError?: boolean;
  className?: string;
  innerClassName?: string;
  inputClassName?: string;
  inputRef?: React.RefObject<HTMLInputElement | null>;
  maxLength?: number;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  name?: string;
  onClick?: (e: React.MouseEvent<HTMLInputElement>) => void;
}

export function TextInput({
  value,
  onChange,
  transform,
  prefix,
  label,
  error,
  showError,
  className,
  innerClassName,
  inputClassName,
  inputRef,
  ...props
}: TextInputProps) {
  return (
    <div className={className}>
      {label && (
        <p className="block text-sm font-bold uppercase tracking-wider mb-2">
          {label}
        </p>
      )}
      <div className={clsx("flex items-center", innerClassName)}>
        {prefix && (
          <span className="text-md font-bold uppercase tracking-widest underline underline-offset-4 whitespace-nowrap">
            {prefix}
          </span>
        )}
        <input
          type="text"
          value={value}
          onChange={(e) =>
            onChange(transform ? transform(e.target.value) : e.target.value)
          }
          className={clsx("outline-none", inputClassName)}
          autoComplete="off"
          ref={inputRef}
          {...props}
        />
      </div>
      {showError !== undefined && (
        <FieldError show={showError} message={error} />
      )}
    </div>
  );
}
