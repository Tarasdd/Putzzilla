import { Link } from "react-router-dom";
import styles from "./NotFound.module.scss";

const NotFound = () => (
  <main className={styles.notFound}>
    <h1>404</h1>
    <p>Diese Seite wurde leider nicht gefunden.</p>
    <Link to="/" className={styles.link}>
      Zur Startseite
    </Link>
  </main>
);

export default NotFound;
