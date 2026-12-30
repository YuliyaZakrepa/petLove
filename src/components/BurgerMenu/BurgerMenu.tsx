import { useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Modal from "../Modal/Modal";
import css from "./BurgerMenu.module.css";

interface BurgerMenuProps {
  onClose: () => void;
  isLoggedIn?: boolean;
  onLogout?: () => void;
}

const links = [
  { to: "/news", label: "News" },
  { to: "/notices", label: "Find pet" },
  { to: "/friends", label: "Our friends" },
];

export default function BurgerMenu({
  onClose,
  isLoggedIn = false,
  onLogout,
}: BurgerMenuProps) {
  const { pathname } = useLocation();
  const isHome = pathname === "/home";

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1440px)");
    const handleChange = () => {
      if (media.matches) onClose();
    };
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, [onClose]);

  return (
    <Modal
      onClose={onClose}
      className={`${css.menu} ${isHome ? "" : css.yellow}`}
      backdropClassName={css.overlay}
      closeClassName={isHome ? "" : css.closeWhite}
    >
      <nav className={css.nav}>
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onClose}
            className={({ isActive }) =>
              `${css.link} ${isActive ? css.active : ""}`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <div className={css.auth}>
        {isLoggedIn ? (
          <button
            type="button"
            className={css.primary}
            onClick={() => {
              onClose();
              onLogout?.();
            }}
          >
            Log out
          </button>
        ) : (
          <>
            <Link to="/login" className={css.primary} onClick={onClose}>
              Log in
            </Link>
            <Link to="/register" className={css.secondary} onClick={onClose}>
              Registration
            </Link>
          </>
        )}
      </div>
    </Modal>
  );
}
