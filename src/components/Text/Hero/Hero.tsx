
import style from "./Hero.module.css";
import furniture from "../../../assets/furniture.jpg";

export const Hero = () => {
  return (
    <div className={style.mainHero}>
      <section
        className={style.hero}
        style={{ backgroundImage: `url(${furniture})` }}
      >
        <div className={style.overlay}></div>

        <div className={style.heroContent}>
          <h1 className={style.heroTopic}>
            WELCOME TO MODERN FURNITURE
          </h1>

          <h2 className={style.heroh2}>
            We offer high-quality, stylish furniture at affordable
            prices to help you create a comfortable and beautiful
            home. Shop with us and find the perfect pieces for
            every room.
          </h2>

          <div className={style.buttonStyle}>
            <button className={style.button}>
              Shop Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
