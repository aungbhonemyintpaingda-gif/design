import { aboutHero, aboutStoryImage, aboutFinal } from '../../assets/images/about';
import styles from './About.module.css';

export default function About() {
  return (
    <main>
      <section className={styles.hero}>
        <img src={aboutHero} alt="About Noir / Form" className={styles['hero-image']} />
        <div className={styles['hero-overlay']} />
        <h1 className={styles['hero-title']}>About NOIR / FORM</h1>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className={styles.story}>
            <div className={styles['story-text']}>
              <div className={styles['story-text-eyebrow']}>Our Story</div>
              <h2 className={styles['story-text-title']}>
                Built on the belief that simplicity lasts.
              </h2>
              <div className={styles['story-text-body']}>
                <p>
                  NOIR / FORM was founded in 2021 with a simple premise: clothing
                  should be considered, functional and timeless. We design for the
                  everyday—for the commute, for long days, for moments that don't
                  make it to social media.
                </p>
                <p>
                  Our approach is quiet. We avoid seasonal spectacle in favor of
                  refining silhouettes year after year. A slightly better shoulder
                  line. A more considered fabric. Details that you feel rather than
                  see.
                </p>
                <p>
                  We work with a small network of mills and factories, selected over
                  years of collaboration. Every piece is produced in limited runs,
                  with attention paid to the people, the materials and the planet.
                </p>
                <p>
                  This isn't fast fashion. This is clothing you'll wear for seasons,
                  not weeks. Clothing that ages with you.
                </p>
              </div>
            </div>
            <div className={styles['story-image-wrap']}>
              <img src={aboutStoryImage} alt="Our atelier" className={styles['story-image']} />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.philosophy}>
        <h2 className={styles['philosophy-title']}>
          Less Noise.<br />Better Design.
        </h2>
        <p className={styles['philosophy-sub']}>
          We believe clothing should be considered, functional and timeless.
          Pieces that work as hard as you do, season after season.
        </p>
      </section>

      <section>
        <div className={styles['final-image']}>
          <img src={aboutFinal} alt="Noir Form collection" />
        </div>
      </section>
    </main>
  );
}
