import { useCallback, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../../../assets/logo.png";
import burgerIcon from "../../../assets/serviceNav/burger.svg";
import { getHeaderTabs } from "../../../data/serviceNav";
import ServiceDropdown from "../ServiceDropdown/ServiceDropdown";
import ServiceMobileMenu from "../ServiceMobileMenu/ServiceMobileMenu";
import styles from "./ServiceHeader.module.scss";

// Header for all service subpages. Same on every page:
// the current page is shown as the first, highlighted tab; the list comes from data/serviceNav.ts.
function ServiceHeader() {
  const { pathname } = useLocation();
  const tabs = getHeaderTabs(pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          <img src={logo} alt="Putzzilla Cleaning" />
        </Link>

        {/* Desktop: tabs + dropdown */}
        <nav className={styles.nav} aria-label="Dienstleistungen">
          {tabs.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? `${styles.tab} ${styles.active}` : styles.tab
              }
            >
              {item.tabLabel ?? item.label}
            </NavLink>
          ))}
          <ServiceDropdown />
        </nav>

        {/* Phone / tablet: burger opens the side menu */}
        <button
          type="button"
          className={styles.burger}
          aria-label="Menü öffnen"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <img src={burgerIcon} alt="" width={38} height={35} />
        </button>
      </div>

      <ServiceMobileMenu open={menuOpen} onClose={closeMenu} />
    </header>
  );
}

export default ServiceHeader;
