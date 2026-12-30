import { useState } from "react";
import { useFormContext, useFormState, useWatch } from "react-hook-form";
import Icon from "../Icon/Icon";
import css from "./FormInput.module.css";

interface FormInputProps {
  name: string;
  placeholder: string;
  type?: string;
  deps?: string;
}

export default function FormInput({
  name,
  placeholder,
  type = "text",
  deps,
}: FormInputProps) {
  const { register, control } = useFormContext();
  const { errors, touchedFields, isSubmitted } = useFormState({
    control,
    name,
  });
  const value = useWatch({ control, name });
  const [show, setShow] = useState(false);
  const fieldError = errors[name]?.message as string | undefined;
  const error = value || isSubmitted ? fieldError : undefined;

  const isPassword = type === "password";
  const isSuccess =
    !error && Boolean(value) && Boolean(touchedFields[name] || isSubmitted);
  const status = error ? css.error : isSuccess ? css.success : "";

  return (
    <div className={css.fieldBox}>
      <div className={css.wrapper}>
        <input
          {...register(name, { deps })}
          type={isPassword && show ? "text" : type}
          placeholder={placeholder}
          aria-label={placeholder}
          aria-invalid={Boolean(error)}
          className={`${css.input} ${status}`}
        />
        <div className={css.icons}>
          {error && (
            <Icon name="icon-cross" size={18} className={css.crossIcon} />
          )}
          {isSuccess && (
            <Icon name="icon-check" size={18} className={css.checkIcon} />
          )}
          {isPassword && (
            <button
              type="button"
              className={css.eyeBtn}
              onClick={() => setShow((prev) => !prev)}
              aria-label={show ? "Hide password" : "Show password"}
            >
              <Icon name={show ? "icon-eye" : "icon-eye-off"} size={18} />
            </button>
          )}
        </div>
      </div>
      {error && <span className={css.message}>{error}</span>}
    </div>
  );
}
