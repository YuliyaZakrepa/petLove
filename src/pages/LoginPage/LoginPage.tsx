import css from "./LoginPage.module.css";
import dogMob1x from "../../assets/login/dog_mob_1x.png";
import dogMob2x from "../../assets/login/dog_mob_2x.png";
import dogTab1x from "../../assets/login/dog_tab_1x.png";
import dogTab2x from "../../assets/login/dog_tab_2x.png";
import dogDesk1x from "../../assets/login/dog_desk_1x.png";
import dogDesk2x from "../../assets/login/dog_desk_2x.png";
import LoginForm from "../../components/LoginForm/LoginForm";

export default function LoginPage() {
  return (
    <div className={`container ${css.loginPage}`}>
      <div className={css.imgContainer}>
        <picture className={css.loginImg}>
          <source
            media="(min-width: 1280px)"
            srcSet={`${dogDesk1x} 1x, ${dogDesk2x} 2x`}
          />
          <source
            media="(min-width: 768px)"
            srcSet={`${dogTab1x} 1x, ${dogTab2x} 2x`}
          />
          <img
            src={dogMob1x}
            srcSet={`${dogMob1x} 1x, ${dogMob2x} 2x`}
            alt="Cat"
            className={css.dogImg}
          />
        </picture>
        <div className={css.review}>
          <div className={css.circle}>
            <img
              src="src/assets/login/dog.png"
              alt="cat"
              width={32}
              height={32}
            />
          </div>
          <div className={css.aboutDogContainer}>
            <div className={css.dogName}>
              <span className={css.name}>Rich</span>
              <p>
                Birthday:<span>21.09.2020</span>
              </p>
            </div>
            <p className={css.text}>
              Rich would be the perfect addition to an active family that loves
              to play and go on walks. I bet he would love having a doggy
              playmate too!
            </p>
          </div>
        </div>
      </div>
      <LoginForm />
    </div>
  );
}
