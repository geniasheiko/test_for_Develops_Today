import { useEffect, useState } from "react";
import styles from "./Toast.module.css";

type ToastType = "success" | "error" | "info" | "warning";

type Props = {
  message: string;
  smile?: string;
  type?: ToastType;
  duration?: number;
  onClose?: () => void;
  closable?: boolean;
};

export const Toast = ({
  message,
  smile,
  type = "info",
  duration = 3000,
  onClose,
  closable = true,
}: Props) => {
  const [visable, setVisable] = useState(true);

  const smileType: Record<ToastType, string> = {
    success: "😊",
    error: "😞",
    info: "😐",
    warning: "😳",
  };

  const currentSmile = smile || smileType[type];

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisable(false);
      setTimeout(() => onClose?.(), 300);
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);
  if (!visable) return null;

  return (
    <div className={`${styles.toast} ${styles[type]} ${styles.show}`}>
      <span className={styles.smile}>{currentSmile}</span>
      <span className={styles.message}>{message}</span>
      {closable && (
        <button
          onClick={() => {
            setVisable(false);
            setTimeout(() => onClose?.(), 300);
          }}
          className={styles.close}
          aria-label="Close toast"
        >
          ✕
        </button>
      )}
    </div>
  );
};
