import css from "./RegisterPage.module.css";
import { Link } from "react-router-dom";
import catMob1x from "../../assets/registration/cat_mob_1x.png";
import catMob2x from "../../assets/registration/cat_mob_2x.png";
import catTab1x from "../../assets/registration/cat_tab_1x.png";
import catTab2x from "../../assets/registration/cat_tab_2x.png";
import catDesk1x from "../../assets/registration/cat_desk_1x.png";
import catDesk2x from "../../assets/registration/cat_desk_2x.png";
import RegistrationForm from "../../components/RegistrationForm/RegistrationForm";

export default function RegisterPage() {
  return (
    <div className={`container ${css.loginPage}`}>
      <div className={css.imgContainer}>
        <picture className={css.registrationImg}>
          <source
            media="(min-width: 1440px)"
            srcSet={`${catDesk1x} 1x, ${catDesk2x} 2x`}
          />
          <source
            media="(min-width: 768px)"
            srcSet={`${catTab1x} 1x, ${catTab2x} 2x`}
          />
          <img
            src={catMob1x}
            srcSet={`${catMob1x} 1x, ${catMob2x} 2x`}
            alt="Cat"
            className={css.catImg}
          />
        </picture>
        <div className={css.review}>
          <div className={css.circle}>
            <img
              src="src/assets/registration/cat_review.png"
              alt="cat"
              width={32}
              height={32}
            />
          </div>
          <div className={css.aboutCatContainer}>
            <p className={css.catName}>
              <span>Jack</span>Birthday: <span>18.10.2021</span>
            </p>
            <p className={css.text}>
              Jack is a gray Persian cat with green eyes. He loves to be
              pampered and groomed, and enjoys playing with toys.
            </p>
          </div>
        </div>
      </div>
      <RegistrationForm />
      <p className={css.linkText}>
        Already have an account?
        <Link to="/login" className={css.link}>
          Login
        </Link>
      </p>
    </div>
  );
}
