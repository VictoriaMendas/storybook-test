import { useState } from "react";
import type { SidebarMenuProps } from "./SidebarMenu.types";
import styles from "./SidebarMenu.module.css";

const SidebarMenu = ({ open, items, onClose }: SidebarMenuProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <>
      {open && <div className={styles.overlay} onClick={onClose} />}

      <div className={`${styles.sidebar} ${open ? styles.open : ""}`}>
        {items.map((item, idx) => (
          <div key={idx} className={styles.item}>
            <button className={styles.button} onClick={() => handleToggle(idx)}>
              {item.label}
            </button>

            {item.children && idx === openIndex && (
              <div className={styles.submenu}>
                {item.children.map((child, i) => (
                  <div key={i}>{child.label}</div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
};

export default SidebarMenu;
