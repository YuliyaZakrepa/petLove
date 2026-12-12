import Logo from "../../components/Logo/Logo";
import css from "./MainPage.module.css";

export default function MainPage() {
  return (
    <div className={css.mainSection}>
      <Logo />
    </div>
  );
}
