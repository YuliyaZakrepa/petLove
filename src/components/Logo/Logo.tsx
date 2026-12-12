import { Link } from "react-router-dom";
import Icon from "../Icon/Icon";
import css from "./Logo.module.css";
export default function Logo() {
  return (
    <Link to="/home" className={css.logo}>
      petl
      <Icon className={css.iconLogo} name="icon-heart" />
      ve
    </Link>
  );
}
