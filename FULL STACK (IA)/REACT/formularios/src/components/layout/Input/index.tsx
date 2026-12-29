import "./Input.css";
import React, { useId } from "react";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  inputClassName?: string;
  id?: string;
};

export function Input(props: InputProps) {
  const generatedId = useId();
  const inputId = props.id ?? generatedId;

  const containerClass = `input-container ${props.className?.trim() ?? ""}`;
  const fieldClass = `input-field ${props.inputClassName?.trim() ?? ""}`;

  return (
    <div className={containerClass}>
      <label htmlFor={inputId} className="input-label">
        {props.label}
      </label>
      <input
        {...props}
        id={inputId}
        type={props.type ?? "text"}
        className={fieldClass}
        aria-invalid={Boolean(props.error)}
      />
      {props.error && (
        <span className="input-error" role="alert">
          {props.error}
        </span>
      )}
    </div>
  );
}
