import { useId, type ReactNode } from 'react';
import styles from './OurServices.module.scss';
import calendarIcon from '../../../assets/iconsForServices/BüroreinigungIcons/Frame5.svg';

// One service card: icon + short text under it.
// The icon is decorative (the text already says what it is), so it gets alt="".
export type ServicesIcons = {
    src: string;
    width: number;
    height: number;
    descriptionServices: string;
}

type Props = {
    title: string;
    subtitle: string;
    icons?: ServicesIcons[];
    bookingTitle: string;
    bookingText: string;
    // ReactNode, so the page can mark keywords with <strong>
    description: ReactNode;
};

const OurServices = ({ title, subtitle, icons, bookingTitle, bookingText, description }: Props) => {
  const titleId = useId();

  return (
    <section className={styles.ourServices} aria-labelledby={titleId}>
        <div className={styles.container}>
            <div className={styles.textContainer}>
                <h2 id={titleId} className={styles.title}>{title}</h2>
                <p className={styles.subtitle}>{subtitle}</p>
            </div>

            {/* A list, so Google and screen readers see the services as a set */}
            {icons && (
                <ul className={styles.servicesContainer}>
                    {icons.map((icon) => (
                        <li key={icon.descriptionServices} className={styles.service}>
                            <img
                                src={icon.src}
                                alt=""
                                width={icon.width}
                                height={icon.height}
                                loading="lazy"
                                decoding="async"
                                className={styles.icon}
                            />
                            <p className={styles.serviceText}>{icon.descriptionServices}</p>
                        </li>
                    ))}
                </ul>
            )}

            {/* Yellow box "Wann Sie uns buchen können" */}
            <div className={styles.booking}>
                <div className={styles.bookingIcon} aria-hidden="true">
                    <img src={calendarIcon} alt="" width={56} height={56} />
                </div>
                <div>
                    <h3 className={styles.bookingTitle}>{bookingTitle}</h3>
                    <p className={styles.bookingText}>{bookingText}</p>
                </div>
            </div>

            <div className={styles.divider} aria-hidden="true" />

            {/* SEO text with the main keywords of the page */}
            <p className={styles.description}>{description}</p>
        </div>
    </section>
    )
}

export default OurServices;
