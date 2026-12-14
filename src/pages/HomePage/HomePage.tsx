import Header from "../../components/Header/Header";
import css from "./HomePage.module.css";

export default function HomePage() {
  return (
    <section className="section">
      <div className={`container ${css.hero}`}>
        <div className={css.wrapper}>
          <Header />
          <div className={css.contentHero}>
            <h1 className={css.titleHero}>
              Take good <span>care</span> of your small pets
            </h1>
            <p className={css.textHero}>
              Choosing a pet for your home is a choice that is meant to enrich
              your life with immeasurable joy and tenderness.
            </p>
          </div>
        </div>
        <picture className={css.heroBottom}>
          <source
            media="(min-width: 1440px)"
            srcSet="src/assets/hero/hero_img_desk_1x.jpg 1x, src/assets/hero/hero_img_desk_2x.jpg 2x"
          />
          <source
            media="(min-width: 768px)"
            srcSet="src/assets/hero/hero_img_tab_1x.jpg 1x, src/assets/hero/hero_img_tab_2x.jpg 2x"
          />
          <img
            src="src/assets/hero/hero_img_mob_1x.jpg"
            srcSet="src/assets/hero/hero_img_mob_1x.jpg 1x, src/assets/hero/hero_img_mob_2x.jpg 2x"
            alt="A women with dog"
            className={css.heroImg}
          />
        </picture>
      </div>
    </section>
  );
}
