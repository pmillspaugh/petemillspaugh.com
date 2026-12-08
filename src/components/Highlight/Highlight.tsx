import styles from "./Highlight.module.css";

export default function Highlight({ children }) {
  return <mark className={styles.highlight}>{children}</mark>;
}
