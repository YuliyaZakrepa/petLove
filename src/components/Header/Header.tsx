import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import css from "./Header.module.css";
import Logo from "../Logo/Logo";
import Icon from "../Icon/Icon";
import BurgerMenu from "../BurgerMenu/BurgerMenu";

const links = [
  { to: "/news", label: "News" },
  { to: "/notices", label: "Find pet" },
  { to: "/friends", label: "Our friends" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // тимчасово, поки немає авторизації
  const isLoggedIn = false;
  const handleLogout = () => {};

  return (
    <header className={css.header}>
      <Logo className={css.logoHeader} />

      <nav className={css.nav}>
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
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
            className={css.logoutBtn}
            onClick={handleLogout}
          >
            Log out
          </button>
        ) : (
          <>
            <Link to="/login" className={css.primary}>
              Log in
            </Link>
            <Link to="/register" className={css.secondary}>
              Registration
            </Link>
          </>
        )}
      </div>

      <div className={css.buttonMobile}>
        {isLoggedIn && (
          <button
            type="button"
            className={css.buttonProfile}
            aria-label="Profile"
          >
            <Icon size={20} name="icon-user" />
          </button>
        )}
        <button
          type="button"
          className={css.buttonMenu}
          onClick={() => setIsMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={isMenuOpen}
        >
          <Icon size={32} name="icon-menu" />
        </button>
      </div>

      {isMenuOpen && (
        <BurgerMenu
          isLoggedIn={isLoggedIn}
          onLogout={handleLogout}
          onClose={() => setIsMenuOpen(false)}
        />
      )}
    </header>
  );
}
