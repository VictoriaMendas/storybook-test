import { useState } from "react";
import type { InputProps } from "./Input.types";
import styles from "./Input.module.css";

const Input = ({
  type = "text",
  value,
  placeholder = "",
  clearable = false,
  onChange,
}: InputProps) => {
  const [internalValue, setInternalValue] = useState("");

  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const handleChange = (newValue: string) => {
    if (!isControlled) {
      setInternalValue(newValue);
    }
    onChange?.(newValue);
  };

  const [visible, setVisible] = useState(false);
  const actualType = type === "password" && visible ? "text" : type;

  return (
    <div className={styles.wrapper}>
      <div className={styles.inputContainer}>
        <input
          type={actualType}
          value={currentValue}
          placeholder={placeholder}
          onChange={(e) => handleChange(e.target.value)}
          className={styles.input}
        />

        {type === "password" && (
          <button
            type="button"
            className={styles.icon}
            onClick={() => setVisible((prev) => !prev)}
          >
            {visible ? (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            ) : (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a19.74 19.74 0 014.06-5.94" />
                <path d="M1 1l22 22" />
                <path d="M9.53 9.53A3 3 0 0114.47 14.47" />
              </svg>
            )}
          </button>
        )}

        {clearable && currentValue && (
          <button
            type="button"
            className={styles.clear}
            onClick={() => handleChange("")}
          >
            ✖
          </button>
        )}
      </div>
    </div>
  );
};

export default Input;
