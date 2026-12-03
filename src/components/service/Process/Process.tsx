import { useEffect, useId, useRef, useState } from 'react';
import styles from './Process.module.scss';

// One step of the timeline: heading + short text
export type ProcessStep = {
    title: string;
    text: string;
}

type Props = {
    title: string;
    steps: ProcessStep[];
};

const Process = ({ title, steps }: Props) => {
  const titleId = useId();
  const listRef = useRef<HTMLOListElement>(null);

  // false = show everything at once (no JS yet, or the visitor turned animations off).
  // The text is always in the HTML, so Google reads it either way.
  const [animate, setAnimate] = useState(false);
  // How many steps are already shown (they appear one by one, in order)
  const [visibleSteps, setVisibleSteps] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) return;

    setAnimate(true);
    const items = Array.from(list.children);

    // A step appears when it scrolls into view (a bit above the bottom edge of the screen)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = items.indexOf(entry.target);
          // Math.max: if the visitor scrolls fast, all earlier steps appear too
          setVisibleSteps((prev) => Math.max(prev, index + 1));
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -15% 0px', threshold: 0.3 }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.process} aria-labelledby={titleId}>
        <h2 id={titleId} className={styles.title}>{title}</h2>

        {/* <ol> = numbered list, so Google understands these are steps in order */}
        <ol ref={listRef} className={styles.steps}>
            {steps.map((step, index) => {
                const isLast = index === steps.length - 1;
                // 1st and 3rd step on the left, 2nd and 4th on the right
                const side = index % 2 === 0 ? styles.left : styles.right;
                const hidden = animate && index >= visibleSteps ? styles.hidden : '';

                return (
                    <li key={step.title} className={`${styles.step} ${side} ${hidden}`}>
                        {/* The circle is only decoration: the <ol> already gives the number */}
                        <div className={isLast ? `${styles.circle} ${styles.circleDone}` : styles.circle} aria-hidden="true">
                            {isLast ? (
                                <svg viewBox="0 0 24 24" width="24" height="24" fill="none">
                                    <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            ) : (
                                index + 1
                            )}
                        </div>
                        <div className={styles.content}>
                            <h3 className={styles.stepTitle}>{step.title}</h3>
                            <p className={styles.stepText}>{step.text}</p>
                        </div>
                    </li>
                );
            })}
        </ol>
    </section>
    )
}

export default Process;
