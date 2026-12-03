import { useId, useState } from "react";
import { useLocation } from "react-router-dom";
import { sendRequest } from "../../../services/sendRequest";
import styles from "./CallbackForm.module.scss";

// Same slots as the callback form on the home page
const TIME_SLOTS = [
  "08:00 - 10:00",
  "10:00 - 12:00",
  "12:00 - 14:00",
  "14:00 - 16:00",
  "16:00 - 18:00",
  "18:00 - 20:00",
  "20:00 - 22:00",
];

type Status = "idle" | "sending" | "success" | "error";

const EMPTY = { name: "", time: "", phone: "" };

// Quick callback request under the hero of every service subpage.
// Sends name, preferred time and phone to Telegram via /api/send-request.
function CallbackForm() {
  const id = useId();
  const { pathname } = useLocation();
  const [data, setData] = useState(EMPTY);
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    // Phone: digits, +, - and spaces only (the server checks the same rule)
    const next = name === "phone" ? value.replace(/[^\d+\-\s]/g, "").slice(0, 20) : value;
    setData((prev) => ({ ...prev, [name]: next }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      // page: tells the team which service the visitor was looking at
      await sendRequest({ type: "callback", ...data, page: pathname });

      // Google Ads: track the lead via GTM (only on successful submit)
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "submit_lead_form" });

      setData(EMPTY);
      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    // id="rueckruf": other blocks link here (e.g. the "Rückruf anfordern" button)
    <div id="rueckruf" className={styles.wrapper}>
      <form className={styles.form} onSubmit={handleSubmit} aria-label="Rückruf anfordern">
        <div className={styles.fields}>
          {/* Labels are hidden visually (design shows placeholders only) but read by screen readers */}
          <div className={styles.field}>
            <label htmlFor={`${id}-name`} className={styles.visuallyHidden}>
              Name
            </label>
            <input
              id={`${id}-name`}
              name="name"
              type="text"
              placeholder="Name"
              autoComplete="name"
              maxLength={100}
              value={data.name}
              onChange={handleChange}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor={`${id}-time`} className={styles.visuallyHidden}>
              Ihre Erreichbarkeit
            </label>
            <select
              id={`${id}-time`}
              name="time"
              value={data.time}
              onChange={handleChange}
              // Grey italic like a placeholder until a slot is picked
              className={data.time ? undefined : styles.empty}
            >
              <option value="">Ihre Erreichbarkeit</option>
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot} Uhr
                </option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor={`${id}-phone`} className={styles.visuallyHidden}>
              Telefonnummer (Pflichtfeld)
            </label>
            <input
              id={`${id}-phone`}
              name="phone"
              type="tel"
              inputMode="tel"
              placeholder="000 000 00 00"
              autoComplete="tel"
              required
              minLength={5}
              value={data.phone}
              onChange={handleChange}
            />
          </div>
        </div>

        <button className={styles.button} type="submit" disabled={status === "sending"}>
          Anruf
        </button>
      </form>

      {/* Announced by screen readers without moving focus */}
      <p className={styles.status} role="status" aria-live="polite">
        {status === "success" && "Vielen Dank! Wir rufen Sie in Kürze zurück."}
        {status === "error" && "Leider ist ein Fehler aufgetreten. Bitte versuchen Sie es später noch einmal."}
      </p>
    </div>
  );
}

export default CallbackForm;
