import { FieldError } from "@/components/ui/FieldError";

interface FormProps {
  onSubmit: () => void;
  error?: string;
  showError: boolean;
  children: React.ReactNode;
  className?: string;
  errorClassName?: string;
}

export function Form({
  onSubmit,
  error,
  showError,
  children,
  className,
  errorClassName,
}: FormProps) {
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className={className}
    >
      {children}
      <FieldError
        show={showError}
        message={error}
        className={errorClassName}
      />
    </form>
  );
}
