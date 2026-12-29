import { useState } from "react";
import { useField } from "formik";
import Icon from "../Icon/Icon";
import css from "./FormInput.module.css";

interface FormInputProps {
  name: string;
  placeholder: string;
  type?: "text" | "email" | "password";
}

export default function FormInput({
  name,
  placeholder,
  type = "text",
}: FormInputProps) {
  const [field, meta] = useField(name);
  const [show, setShow] = useState(false);

  const isPassword = type === "password";
  const isError = meta.touched && Boolean(meta.error);
  const isSuccess = meta.touched && !meta.error && Boolean(field.value);
  const status = isError ? css.error : isSuccess ? css.success : "";
  const showEye = isPassword && !isError && !isSuccess;

  return (
    <div className={css.fieldBox}>
      <div className={css.wrapper}>
        <input
          {...field}
          type={showEye && show ? "text" : type}
          placeholder={placeholder}
          aria-label={placeholder}
          aria-invalid={isError}
          className={`${css.input} ${status}`}
        />
        <div className={css.icons}>
          {showEye && (
            <button
              type="button"
              className={css.eyeBtn}
              onClick={() => setShow(!show)}
              aria-label={show ? "Hide password" : "Show password"}
            >
              <Icon name={show ? "icon-eye" : "icon-eye-off"} size={18} />
            </button>
          )}
          {isError && (
            <Icon name="icon-cross" size={18} className={css.crossIcon} />
          )}
          {isSuccess && (
            <Icon name="icon-check" size={18} className={css.checkIcon} />
          )}
        </div>
      </div>
      {isError && <span className={css.message}>{meta.error}</span>}
    </div>
  );
}
