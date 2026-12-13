import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

type BaseProps = {
  label: string;
  name: string;
  errors?: Record<string, string[]>;
};

type InputFieldProps = BaseProps & { multiline?: false } & InputHTMLAttributes<HTMLInputElement>;
type TextareaFieldProps = BaseProps & { multiline: true } & TextareaHTMLAttributes<HTMLTextAreaElement>;

export function FormField(props: InputFieldProps | TextareaFieldProps) {
  const { label, name, errors, multiline, id = name, ...rest } = props;
  const error = errors?.[name]?.join(" ");
  const errorId = `${id}-error`;
  const shared = {
    id,
    name,
    className: `input ${error ? "input-error" : ""}`,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
  };

  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      {multiline
        ? <textarea rows={4} {...shared} {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)} />
        : <input {...shared} {...(rest as InputHTMLAttributes<HTMLInputElement>)} />}
      {error ? <p id={errorId} className="field-error">{error}</p> : null}
    </div>
  );
}
