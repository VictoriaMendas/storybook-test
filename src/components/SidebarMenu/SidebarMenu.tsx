import { useState } from "react";
import type { SidebarMenuProps } from "./SidebarMenu.types";
import styles from "./SidebarMenu.module.css";

const SidebarMenu = ({ open, items, onClose }: SidebarMenuProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [activeItem, setActiveItem] = useState<string | null>(null);

  const handleToggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  const handleActive = (label: string) => {
    setActiveItem(label);
  };

  return (
    <>
      {open && <div className={styles.overlay} onClick={onClose} />}

      <div className={`${styles.sidebar} ${open ? styles.open : ""}`}>
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          const hasChildren = !!item.children;

          return (
            <div key={idx}>
              <button
                className={`${styles.button} ${
                  activeItem === item.label ? styles.active : ""
                }`}
                onClick={() => {
                  handleActive(item.label);
                  if (hasChildren) handleToggle(idx);
                }}
              >
                {item.label}
                {hasChildren && (
                  <span className={styles.arrow}>{isOpen ? "▲" : "▼"}</span>
                )}
              </button>

              {hasChildren && (
                <div
                  className={`${styles.submenu} ${isOpen ? styles.open : ""}`}
                >
                  {item.children?.map((child, i) => (
                    <div
                      key={i}
                      className={`${styles.subItem} ${
                        activeItem === child.label ? styles.active : ""
                      }`}
                      onClick={() => handleActive(child.label)}
                    >
                      {child.label}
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
