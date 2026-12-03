import { useEffect, useId, useRef, useState } from 'react';
import styles from './Stats.module.scss';

export type StatsImage = {
    src: string;
    alt: string;
    width: number;
    height: number;
}

type Props = {
    titleStart: string;   // first line of the heading (black)
    highlight: string;    // the number in the heading (green, yellow on phones)
    titleEnd: string;     // end of the heading
    text: string;         // explanation under the heading
    note?: string;        // small green line, e.g. "Seit über 11 Jahren in Augsburg"
    badge: string;        // big white number on the photo
    image: StatsImage;
};

// Timing of the number on the photo (ms)
const COUNT_DELAY = 500;
const COUNT_DURATION = 1800;

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

const Stats = ({ titleStart, highlight, titleEnd, text, note, badge, image }: Props) => {
  const titleId = useId();
  const sectionRef = useRef<HTMLElement>(null);

  const [animate, setAnimate] = useState(false);
  const [visible, setVisible] = useState(false);
  const [badgeText, setBadgeText] = useState(badge);

  // 1) Wait until the block is on screen
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) return;

    setAnimate(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect(); // play only once
      },
      { threshold: 0.35 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!animate) return;

    const match = badge.match(/\d{1,3}(?:\.\d{3})+|\d+/);
    if (!match || match.index === undefined) return;
    const prefix = badge.slice(0, match.index);
    const suffix = badge.slice(match.index + match[0].length);
    const target = Number(match[0].replace(/\./g, ''));

    if (!visible) {
        setBadgeText(`${prefix}0${suffix}`);
        return;
    }

    let frame = 0;
    const startTime = performance.now() + COUNT_DELAY;

    const tick = (now: number) => {
        const progress = Math.min(Math.max((now - startTime) / COUNT_DURATION, 0), 1);
        const value = Math.round(target * easeOutCubic(progress));
        setBadgeText(`${prefix}${value.toLocaleString('de-DE')}${suffix}`);
        if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [animate, visible, badge]);

  const stateClass = animate ? (visible ? styles.visible : styles.hidden) : '';

  return (
    <section ref={sectionRef} className={`${styles.stats} ${stateClass}`} aria-labelledby={titleId}>
        <div className={styles.container}>
            <div className={styles.content}>
                {/* The whole sentence is one heading, so Google reads "Schon über 200.000 m² gereinigt" */}
                <h2 id={titleId} className={styles.title}>
                    <span className={styles.titleStart}>{titleStart}</span>{' '}
                    <span className={styles.highlight}>{highlight}</span>{' '}
                    <span className={styles.titleEnd}>{titleEnd}</span>
                </h2>
                <p className={styles.text}>{text}</p>
                {note && <p className={styles.note}>{note}</p>}
            </div>

            <div className={styles.media}>
                <img
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    decoding="async"
                    className={styles.photo}
                />

                <span className={styles.badge} aria-hidden="true">{badgeText}</span>
            </div>
        </div>
    </section>
    )
}

export default Stats;
