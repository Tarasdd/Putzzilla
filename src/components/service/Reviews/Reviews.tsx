import { useEffect, useId, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import styles from './Reviews.module.scss';
import type { Review } from '../../../data/reviews';

type Props = {
    title: string;
    reviews: Review[];
};

// "Anna Müller" → "AM" (shown when there is no photo)
const getInitials = (name: string) =>
    name.split(' ').map((word) => word[0]).slice(0, 2).join('').toUpperCase();

// Row of 5 stars: the first `rating` are filled
const Stars = ({ rating }: { rating: number }) => (
    <span className={styles.stars} role="img" aria-label={`${rating} von 5 Sternen`}>
        {[1, 2, 3, 4, 5].map((n) => (
            <Star key={n} className={n <= rating ? styles.starFull : styles.starEmpty} aria-hidden="true" />
        ))}
    </span>
);

const Reviews = ({ title, reviews }: Props) => {
  const titleId = useId();
  const listRef = useRef<HTMLUListElement>(null);
  // Which card is active (for the dots)
  const [activeIndex, setActiveIndex] = useState(0);
  // true = not all cards fit, the row can be scrolled (then arrows and dots are shown)
  const [canScroll, setCanScroll] = useState(false);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  // Check whether the cards fit – again on every resize of the list
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const check = () => {
        setCanScroll(list.scrollWidth > list.clientWidth + 2);
        updatePosition();
    };
    check();
    const observer = new ResizeObserver(check);
    observer.observe(list);
    return () => observer.disconnect();
  }, [reviews.length]);

  // Where are we: start / end of the row, which card is first in view
  const updatePosition = () => {
    const list = listRef.current;
    if (!list) return;

    const cards = Array.from(list.children) as HTMLElement[];
    const isEnd = list.scrollLeft + list.clientWidth >= list.scrollWidth - 2;
    setAtStart(list.scrollLeft <= 2);
    setAtEnd(isEnd);

    if (isEnd) {
        setActiveIndex(cards.length - 1);
        return;
    }

    const paddingLeft = parseFloat(getComputedStyle(list).paddingLeft);
    let closest = 0;
    cards.forEach((card, index) => {
        const distance = Math.abs(card.offsetLeft - paddingLeft - list.scrollLeft);
        const best = Math.abs(cards[closest].offsetLeft - paddingLeft - list.scrollLeft);
        if (distance < best) closest = index;
    });
    setActiveIndex(closest);
  };

  // Click on a dot → scroll to that card
  const goTo = (index: number) => {
    const list = listRef.current;
    const card = list?.children[index] as HTMLElement | undefined;
    if (!list || !card) return;
    const paddingLeft = parseFloat(getComputedStyle(list).paddingLeft);
    list.scrollTo({ left: card.offsetLeft - paddingLeft, behavior: 'smooth' });
  };

  // Arrows: move by exactly one card
  const scrollByCard = (direction: 1 | -1) => {
    const list = listRef.current;
    if (!list) return;
    const cards = list.children as HTMLCollectionOf<HTMLElement>;
    const step = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : list.clientWidth;
    list.scrollBy({ left: step * direction, behavior: 'smooth' });
  };

  // No reviews yet → no block at all (no empty grey section on the page)
  if (reviews.length === 0) return null;

  return (
    <section
        className={canScroll ? `${styles.reviews} ${styles.scrollable}` : styles.reviews}
        aria-labelledby={titleId}
    >
        <h2 id={titleId} className={styles.title}>{title}</h2>

        <div className={styles.slider}>
            {/* Up to 3 cards in a row on desktop; with more it becomes a slider. On phones always a swipe slider. */}
            <ul ref={listRef} className={styles.list} onScroll={updatePosition}>
                {reviews.map((review, index) => (
                    <li key={index} className={styles.card}>
                        {/* figure + blockquote = "this is a quote by this person" for Google */}
                        <figure className={styles.figure}>
                            {review.photo ? (
                                <img
                                    src={review.photo}
                                    alt=""
                                    width={110}
                                    height={110}
                                    loading="lazy"
                                    decoding="async"
                                    className={styles.avatar}
                                />
                            ) : (
                                <div className={styles.avatar} aria-hidden="true">
                                    {getInitials(review.name)}
                                </div>
                            )}
                            <figcaption className={styles.name}>{review.name}</figcaption>
                            {review.rating && <Stars rating={review.rating} />}
                            <blockquote className={styles.text}>
                                <p>{review.text}</p>
                            </blockquote>
                        </figure>
                    </li>
                ))}
            </ul>

            {/* Arrows: desktop only, and only when not all cards fit */}
            {canScroll && (
                <>
                    <button
                        type="button"
                        className={`${styles.arrow} ${styles.arrowPrev}`}
                        aria-label="Vorherige Bewertung"
                        disabled={atStart}
                        onClick={() => scrollByCard(-1)}
                    >
                        <ChevronLeft aria-hidden="true" />
                    </button>
                    <button
                        type="button"
                        className={`${styles.arrow} ${styles.arrowNext}`}
                        aria-label="Nächste Bewertung"
                        disabled={atEnd}
                        onClick={() => scrollByCard(1)}
                    >
                        <ChevronRight aria-hidden="true" />
                    </button>
                </>
            )}
        </div>

        {/* Dots: on phones always, on desktop only when the row scrolls */}
        {reviews.length > 1 && (
            <div className={styles.dots}>
                {reviews.map((review, index) => (
                    <button
                        key={index}
                        type="button"
                        className={index === activeIndex ? `${styles.dot} ${styles.dotActive}` : styles.dot}
                        aria-label={`Bewertung ${index + 1} von ${review.name} anzeigen`}
                        aria-current={index === activeIndex}
                        onClick={() => goTo(index)}
                    />
                ))}
            </div>
        )}
    </section>
    )
}

export default Reviews;
