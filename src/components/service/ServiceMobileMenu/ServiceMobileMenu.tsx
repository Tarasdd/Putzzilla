import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import logo from "../../../assets/logo.png";
import closeIcon from "../../../assets/serviceNav/close.svg";
import { allServices } from "../../../data/serviceNav";
import { PHONE_LINK } from "../../../data/contact";
import styles from "./ServiceMobileMenu.module.scss";

type Props = {
  open: boolean;
  onClose: () => void;
};

// Slide-in panel from the right with all services (phones and tablets).
function ServiceMobileMenu({ open, onClose }: Props) {
  // While open: lock page scroll, close on Esc
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
    
  }, [open, onClose]);

  return (
    // inert: hidden panel can't be focused or clicked
    <div className={open ? `${styles.root} ${styles.open}` : styles.root} inert={!open}>
      <div className={styles.overlay} onClick={onClose} />

      <aside
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-label="Dienstleistungen"
      >
        <div className={styles.top}>
          <img src={logo} alt="Putzzilla Cleaning" className={styles.logo} />
          <button
            type="button"
            className={styles.close}
            aria-label="Menü schließen"
            onClick={onClose}
          >
            <img src={closeIcon} alt="" width={22} height={22} />
          </button>
        </div>

        <nav className={styles.list}>
          {allServices.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? `${styles.item} ${styles.itemActive}` : styles.item
              }
              onClick={onClose}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <a href={PHONE_LINK} className={styles.call}>
          Anruf
        </a>
      </aside>
    </div>
  );
}

export default ServiceMobileMenu;
