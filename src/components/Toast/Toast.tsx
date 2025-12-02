import { useEffect, useState } from "react";
import type { ToastProps } from "./Toast.types";
import styles from "./Toast.module.css";

const Toast = ({
  message,
  type = "info",
  duration = 3000,
  onClose,
  showCloseButton = true,
}: ToastProps) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // анімація появи
    setVisible(true);

    // авто-закриття
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onClose?.(), 300); // щоб дати час анімації закриття
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div
      className={`${styles.toast} ${styles[type]} ${
        visible ? styles.visible : ""
      }`}
    >
      <span>{message}</span>

      {showCloseButton && (
        <button className={styles.close} onClick={() => onClose?.()}>
          ✖
        </button>
      )}
    </div>
  );
};

export default Toast;
