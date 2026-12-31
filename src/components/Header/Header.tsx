import { useState } from "react";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { logoutUser } from "../../api/auth";
import { clearToken } from "../../api/api";
import { useCurrentUser } from "../../hooks/useCurrentUser";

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
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: user, isLoading } = useCurrentUser();
  const isLoggedIn = Boolean(user) || isLoading;

  const { mutate: logout, isPending } = useMutation({
    mutationFn: logoutUser,
    onSettled: () => {
      clearToken();
      queryClient.setQueryData(["currentUser"], null);
      navigate("/home");
    },
  });

  const handleLogout = () => logout();

  return (
    <header className={`contsiner ${css.header}`}>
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
            disabled={isPending}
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
          <Link to="/profile" className={css.profileLink} aria-label="Profile">
            <span className={css.buttonProfile}>
              <Icon size={20} name="icon-user" />
            </span>
            <span className={css.userName}>{user?.name}</span>
          </Link>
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
