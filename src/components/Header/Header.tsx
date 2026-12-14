import css from "./Header.module.css";
// import Link from "react-router-dom";
import Logo from "../Logo/Logo";
import Icon from "../Icon/Icon";
import { useState } from "react";
import BurgerMenu from "../BurgerMenu/BurgerMenu";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <header className={css.header}>
      <Logo className={css.logoHeader} />
      <div className={css.buttonMobile}>
        <button className={css.buttonProfile} aria-label="Profile">
          <Icon size={20} name="icon-user" />
        </button>
        <button
          className={css.buttonMenu}
          onClick={() => setIsMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={isMenuOpen}
        >
          <Icon size={32} name="icon-menu" />
        </button>
        {isMenuOpen && <BurgerMenu onClose={() => setIsMenuOpen(false)} />}
      </div>
    </header>
  );
}
