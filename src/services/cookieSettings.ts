// Reopens the cookie banner (e.g. from the footer or the privacy policy page).
export const OPEN_COOKIE_SETTINGS_EVENT = "open-cookie-settings";

export const openCookieSettings = () => {
  window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT));
};
