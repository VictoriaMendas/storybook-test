import { useState } from "react";
import type { SidebarMenuProps } from "./SidebarMenu.types";
import styles from "./SidebarMenu.module.css";

const SidebarMenu = ({ open, items, onClose, onToggle }: SidebarMenuProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleItemClick = (idx: number, hasChildren: boolean) => {
    if (!hasChildren) {
      onToggle(); // якщо пункт без children → закриваємо меню
      return;
    }
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <>
      {open && <div className={styles.overlay} onClick={onClose} />}

      <div className={`${styles.sidebar} ${open ? styles.open : ""}`}>
        {items.map((item, idx) => {
          const hasChildren = !!item.children;
          const isOpen = openIndex === idx;

          return (
            <div key={idx}>
              <button
                className={styles.button}
                onClick={() => handleItemClick(idx, hasChildren)}
              >
                <span className={styles.itemContent}>
                  <span className={styles.itemIcon}>{item.icon}</span>
                  {item.label}
                </span>

                {hasChildren ? (
                  <span className={styles.arrow}>{isOpen ? "▲" : "▼"}</span>
                ) : null}
              </button>

              {hasChildren && (
                <div
                  className={`${styles.submenu} ${isOpen ? styles.open : ""}`}
                >
                  {item.children?.map((child, i) => (
                    <div key={i} className={styles.subItem}>
                      {child.icon} {child.label}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default SidebarMenu;
