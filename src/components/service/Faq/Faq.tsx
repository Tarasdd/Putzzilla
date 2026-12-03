import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './Faq.module.scss';
import type { FaqItem } from '../../../data/faq';

type Props = {
    title: string;
    subtitle: string;
    items: FaqItem[];
};

const Faq = ({ title, subtitle, items }: Props) => {
  const id = useId();
  // Which question is open (null = all closed). The first one is open at the start, like in the design.
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  // Structured data for Google: "this page has these questions and answers".
  // Built from the same items, so it always matches the text on the page.
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <section className={styles.faq} aria-labelledby={`${id}-title`}>
        <h2 id={`${id}-title`} className={styles.title}>{title}</h2>
        <p className={styles.subtitle}>{subtitle}</p>

        <div className={styles.list}>
            {items.map((item, index) => {
                const isOpen = openIndex === index;
                const buttonId = `${id}-question-${index}`;
                const panelId = `${id}-answer-${index}`;

                return (
                    <div key={item.question} className={isOpen ? `${styles.item} ${styles.open}` : styles.item}>
                        {/* h3 + button: Google sees a heading, screen readers hear "button, collapsed/expanded" */}
                        <h3 className={styles.question}>
                            <button
                                id={buttonId}
                                type="button"
                                className={styles.button}
                                aria-expanded={isOpen}
                                aria-controls={panelId}
                                onClick={() => toggle(index)}
                            >
                                {item.question}
                                <ChevronDown className={styles.chevron} aria-hidden="true" />
                            </button>
                        </h3>

                        {/* The answer is always in the HTML (only visually collapsed), so Google reads it */}
                        <div id={panelId} role="region" aria-labelledby={buttonId} className={styles.panel}>
                            <div className={styles.panelInner}>
                                <p className={styles.answer}>{item.answer}</p>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>

        <script
            type="application/ld+json"
            // "<" is escaped, so a text containing "</script>" can't break the page
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
        />
    </section>
    )
}

export default Faq;
