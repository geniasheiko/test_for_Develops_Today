import { useState } from "react";
import styles from "./Sidebar.module.css";

type MenuItem = {
  title: string;
  link?: string;
  children?: MenuItem[];
};

type Props = {
  isCollapsed: boolean;
  onClose: () => void;
  items: MenuItem[];
};

export const Sidebar = ({ isCollapsed, onClose, items }: Props) => {
  const [openItems, setOpenItems] = useState<string[]>([]);

  const toggleSubmenu = (label: string) => {
    setOpenItems((prev) =>
      prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]
    );
  };

  const showItems = (menuItems: MenuItem[], level = 0) => {
    return menuItems.map((item) => (
      <div key={item.title} className={styles.menuItem}>
        <div
          className={`${styles.itemTitle} ${
            item.children ? styles.expandable : ""
          }`}
          onClick={() => item.children && toggleSubmenu(item.title)}
          style={{ paddingLeft: `${level * 16}px` }}
        >
          {item.title}
          {item.children && (
            <span className={styles.arrow}>
              {openItems.includes(item.title) ? "▾" : "▸"}
            </span>
          )}
        </div>
        {item.children && openItems.includes(item.title) && (
          <div className={styles.submenu}>
            {showItems(item.children, level + 1)}
          </div>
        )}
      </div>
    ));
  };
  return (
    <>
      {isCollapsed && <div className={styles.backdrop} onClick={onClose} />}
      <aside className={`${styles.sidebar} ${isCollapsed ? styles.open : ""}`}>
        <button className={styles.closeBtn} onClick={onClose}>
          ✕
        </button>
        <nav>{showItems(items)}</nav>
      </aside>
    </>
  );
};
