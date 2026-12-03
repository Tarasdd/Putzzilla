// Allows importing styles
declare module '*.module.scss';
declare module '*.module.sass';
declare module '*.module.css';

// Allows importing plain CSS
declare module '*.css';

// Allows importing images
declare module '*.png';
declare module '*.jpg';
declare module '*.jpeg';
declare module '*.gif';
declare module '*.svg';

// Google Tag Manager
interface Window {
  dataLayer: unknown[];
}

// Google Consent Mode / GTM loader (defined in index.html)
interface Window {
  gtag?: (...args: unknown[]) => void;
  loadGTM?: () => void;
  __gtmLoaded?: boolean;
}
