import { forwardRef, InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string };

const FormInput = forwardRef<HTMLInputElement, Props>(({ label, error, className = "", ...input }, ref) => (
  <label className={`field ${className}`}>
    {label}
    <input ref={ref} aria-invalid={!!error} {...input} />
    {error && <span role="alert" className="error">{error}</span>}
  </label>
));

export default FormInput;
