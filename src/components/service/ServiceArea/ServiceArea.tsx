import { useId } from 'react';
import { MapPin, Phone } from 'lucide-react';
import styles from './ServiceArea.module.scss';
import { cityDistricts, surroundingTowns } from '../../../data/serviceArea';
import { scrollToCallbackForm } from '../../../utils/scrollToCallbackForm';

// "Unser Einsatzgebiet" block.
// The card "Auf einen Blick" is the same everywhere (data/serviceArea.ts),
// the heading and the texts on the right come from the page.

type Props = {
    title: string;
    paragraphs: string[];
};

const ServiceArea = ({ title, paragraphs }: Props) => {
  const titleId = useId();

  // Smooth scroll to the callback form; no form on the page → normal link behaviour
  const handleCallbackClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (scrollToCallbackForm()) e.preventDefault();
  };

  return (
    <section className={styles.area} aria-labelledby={titleId}>
        <div className={styles.container}>
            <div className={styles.textBlock}>
                <div className={styles.bar} aria-hidden="true" />
                <h2 id={titleId} className={styles.title}>{title}</h2>
                {paragraphs.map((paragraph) => (
                    <p key={paragraph} className={styles.text}>{paragraph}</p>
                ))}
            </div>

            {/* Card "Auf einen Blick" */}
            <div className={styles.card}>
                <h3 className={styles.cardTitle}>
                    <MapPin className={styles.pin} aria-hidden="true" />
                    Auf einen Blick
                </h3>

                <ul className={styles.numbers}>
                    <li>
                        <span className={styles.number}>{cityDistricts.length}</span>
                        <span className={styles.label}>Stadtteile in Augsburg</span>
                    </li>
                    <li>
                        <span className={styles.number}>{surroundingTowns.length}</span>
                        <span className={styles.label}>Orte im Umland</span>
                    </li>
                </ul>

                {/* Every place name is real text, so Google connects the page with these areas */}
                <p className={styles.places}>
                    <strong>Stadt:</strong> {cityDistricts.join(', ')}
                </p>
                <p className={styles.places}>
                    <strong>Umland:</strong> {surroundingTowns.join(', ')} und Umgebung
                </p>
            </div>

            <a href="#rueckruf" className={styles.button} onClick={handleCallbackClick}>
                <Phone className={styles.phoneIcon} aria-hidden="true" />
                Rückruf anfordern
            </a>
        </div>
    </section>
    )
}

export default ServiceArea;
