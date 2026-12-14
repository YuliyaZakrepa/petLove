import { Link } from "react-router-dom";
import Icon from "../Icon/Icon";
import css from "./Logo.module.css";
interface LogoProps {
  className?: string;
}
export default function Logo({ className }: LogoProps) {
  return (
    <Link to="/home" className={`${css.logo} ${className ?? ""}`}>
      petl
      <Icon className={css.iconLogo} name="icon-heart" />
      ve
    </Link>
  );
}
