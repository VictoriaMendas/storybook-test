import { useState } from "react";
import type { InputProps } from "./Input.types";
import styles from "./Input.module.css";

const Input = ({
  type = "text",
  value = "",
  placeholder = "",
  clearable = false,
  onChange,
}: InputProps) => {
  const [visible, setVisible] = useState(false);

  const actualType = type === "password" && visible ? "text" : type;

  return (
    <div className={styles.wrapper}>
      <input
        type={actualType}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange?.(e.target.value)}
        className={styles.input}
      />

      {type === "password" && (
        <button
          type="button"
          className={styles.icon}
          onClick={() => setVisible((prev) => !prev)}
        >
          {visible ? "🙈" : "👁"}
        </button>
      )}

      {clearable && value && (
        <button
          type="button"
          className={styles.clear}
          onClick={() => onChange?.("")}
        >
          ✖
        </button>
      )}
    </div>
  );
};

export default Input;
