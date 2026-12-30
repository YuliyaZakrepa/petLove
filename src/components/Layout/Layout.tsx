import { Outlet, useLocation } from "react-router-dom";
import Header from "../Header/Header";
import css from "./Layout.module.css";

export default function Layout() {
  const { pathname } = useLocation();
  const isMain = pathname === "/";
  const isHome = pathname === "/home";

  return (
    <>
      {!isMain && (
        <div
          className={`container ${isHome ? css.headerHome : css.headerPage}`}
        >
          <Header />
        </div>
      )}
      <main>
        <Outlet />
      </main>
    </>
  );
}
