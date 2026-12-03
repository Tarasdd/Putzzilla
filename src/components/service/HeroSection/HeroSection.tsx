import { useId } from "react";
import styles from "./HeroSection.module.scss";

export type HeroImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  mirror?: boolean;
};

type Props = {
  title: string;
  tagline: string;
  text: string;
  image?: HeroImage;
};

function HeroSection({ title, tagline, text, image }: Props) {
  const titleId = useId();

  return (
    <section className={styles.hero} aria-labelledby={titleId}>
      <div className={styles.inner}>
        <div className={styles.content}>
          <h1 id={titleId} className={styles.title}>
            {title}
          </h1>
          <p className={styles.tagline}>{tagline}</p>
          <div className={styles.divider} aria-hidden="true" />
          <p className={styles.text}>{text}</p>
        </div>

        {image && (
          <div className={styles.media}>
            <div className={styles.blob}>
              <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                fetchPriority="high"
                loading="eager"
                decoding="async"
                className={image.mirror ? `${styles.photo} ${styles.mirror}` : styles.photo}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default HeroSection;