import { useEffect, useId, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { FileText, Mail, Phone, X } from 'lucide-react';
import styles from './ContactBar.module.scss';
import whatsAppIcon from '../../../assets/serviceContact/whatsapp-white.svg';
import { sendRequest } from '../../../services/sendRequest';
import { EMAIL_LINK, WHATSAPP_LINK } from '../../../data/contact';
import { scrollToCallbackForm } from '../../../utils/scrollToCallbackForm';

// Fixed contact elements at the bottom of the screen:
// - desktop (≥ 1024px): bar with name + phone → callback request, WhatsApp, e-mail
// - phones/tablets: round phone button; tap → menu with form / WhatsApp / e-mail floats up
// Put it after <Footer />: on desktop it adds empty space under the footer,
// so the bar never covers the end of the page.

type Status = 'idle' | 'sending' | 'success' | 'error';

const STATUS_TEXT: Record<Status, string> = {
    idle: 'Kostenloses Festpreisangebot',
    sending: 'Wird gesendet …',
    success: 'Vielen Dank! Wir rufen Sie zurück.',
    error: 'Fehler – bitte später erneut versuchen.',
};

const ContactBar = () => {
  const id = useId();
  const { pathname } = useLocation();

  // ---- Desktop bar ----
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  // The bar hides while the big callback form at the top is on screen (no double form)
  const [formInView, setFormInView] = useState(false);

  // ---- Phone menu ----
  const [menuOpen, setMenuOpen] = useState(false);
  const firstItemRef = useRef<HTMLButtonElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Watch the callback form at the top of the page.
  // rootMargin "-90%" from the top = only the bottom 10% of the screen (where the bar is) counts.
  // So the bar hides only while the form is right behind it, and shows as soon as
  // the form has moved up a little – not only after it has left the screen.
  useEffect(() => {
    const form = document.getElementById('rueckruf');
    if (!form || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => setFormInView(entry.isIntersecting),
      { rootMargin: '-90% 0px 0px 0px' }
    );
    observer.observe(form);
    return () => observer.disconnect();
  }, [pathname]);

  // After "success" / "error" show the normal text again after a few seconds
  useEffect(() => {
    if (status !== 'success' && status !== 'error') return;
    const timer = setTimeout(() => setStatus('idle'), 6000);
    return () => clearTimeout(timer);
  }, [status]);

  // Menu open: focus the first item, Esc closes it
  useEffect(() => {
    if (!menuOpen) return;
    firstItemRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
            setMenuOpen(false);
            toggleRef.current?.focus();
        }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handlePhoneChange = (value: string) => {
    // only digits, +, - and spaces (same rule as the server)
    setPhone(value.replace(/[^\d+\-\s]/g, '').slice(0, 20));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
        await sendRequest({ type: 'callback', name, phone, time: '', page: pathname });

        // Google Ads: track the lead via GTM (only on successful submit)
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: 'submit_lead_form' });

        setStatus('success');
        setName('');
        setPhone('');
    } catch (error) {
        console.error(error);
        setStatus('error');
    }
  };

  const handleFormClick = () => {
    setMenuOpen(false);
    scrollToCallbackForm();
  };

  return (
    <>
        {/* ===== Desktop bar ===== */}
        <div className={styles.spacer} aria-hidden="true" />
        <div className={formInView ? `${styles.bar} ${styles.barHidden}` : styles.bar} inert={formInView}>
            <form className={styles.barForm} onSubmit={handleSubmit} aria-label="Rückruf anfordern">
                <p
                    className={status === 'error' ? `${styles.barLabel} ${styles.barError}` : styles.barLabel}
                    role="status"
                    aria-live="polite"
                >
                    {STATUS_TEXT[status]}
                </p>

                <label htmlFor={`${id}-name`} className={styles.visuallyHidden}>Name</label>
                <input
                    id={`${id}-name`}
                    className={styles.input}
                    type="text"
                    placeholder="Name"
                    autoComplete="name"
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <label htmlFor={`${id}-phone`} className={styles.visuallyHidden}>Telefonnummer (Pflichtfeld)</label>
                <input
                    id={`${id}-phone`}
                    className={styles.input}
                    type="tel"
                    inputMode="tel"
                    placeholder="Telefonnummer"
                    autoComplete="tel"
                    required
                    minLength={5}
                    value={phone}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                />

                <button type="submit" className={styles.submit} disabled={status === 'sending'}>
                    <Phone className={styles.submitIcon} aria-hidden="true" />
                    Rückruf anfordern
                </button>

                <span className={styles.divider} aria-hidden="true" />

                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className={`${styles.round} ${styles.whatsapp}`} aria-label="Per WhatsApp schreiben">
                    <img src={whatsAppIcon} alt="" width={20} height={20} />
                </a>
                <a href={EMAIL_LINK} className={`${styles.round} ${styles.mail}`} aria-label="E-Mail schreiben">
                    <Mail aria-hidden="true" />
                </a>
            </form>
        </div>

        {/* ===== Phones: round button + menu ===== */}
        <div className={menuOpen ? `${styles.mobile} ${styles.mobileOpen}` : styles.mobile}>
            {/* Dark layer behind the menu; a tap on it closes the menu */}
            <div className={styles.overlay} onClick={() => setMenuOpen(false)} aria-hidden="true" />

            <ul id={`${id}-menu`} className={styles.menu} inert={!menuOpen}>
                <li>
                    <button ref={firstItemRef} type="button" className={styles.menuItem} onClick={handleFormClick}>
                        <span className={styles.menuLabel}>Formular ausfüllen</span>
                        <span className={`${styles.menuIcon} ${styles.iconForm}`} aria-hidden="true"><FileText /></span>
                    </button>
                </li>
                <li>
                    <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className={styles.menuItem} onClick={() => setMenuOpen(false)}>
                        <span className={styles.menuLabel}>WhatsApp</span>
                        <span className={`${styles.menuIcon} ${styles.whatsapp}`} aria-hidden="true">
                            <img src={whatsAppIcon} alt="" width={22} height={22} />
                        </span>
                    </a>
                </li>
                <li>
                    <a href={EMAIL_LINK} className={styles.menuItem} onClick={() => setMenuOpen(false)}>
                        <span className={styles.menuLabel}>E-Mail schreiben</span>
                        <span className={`${styles.menuIcon} ${styles.mail}`} aria-hidden="true"><Mail /></span>
                    </a>
                </li>
            </ul>

            <button
                ref={toggleRef}
                type="button"
                className={styles.toggle}
                aria-expanded={menuOpen}
                aria-controls={`${id}-menu`}
                aria-label={menuOpen ? 'Kontaktmenü schließen' : 'Kontakt aufnehmen'}
                onClick={() => setMenuOpen((open) => !open)}
            >
                <Phone className={styles.toggleIconPhone} aria-hidden="true" />
                <X className={styles.toggleIconClose} aria-hidden="true" />
            </button>
        </div>
    </>
  );
}

export default ContactBar;
