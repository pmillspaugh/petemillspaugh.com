import VisuallyHidden from "@/components/VisuallyHidden";
import styles from "./EmailSignup.module.css";

const EmailSignup = () => {
  return (
    <form
      action="https://buttondown.com/api/emails/embed-subscribe/petemillspaugh"
      method="post"
      className={styles.form}
    >
      <VisuallyHidden>
        <label htmlFor="email">Email</label>
      </VisuallyHidden>
      <input
        id="email"
        name="email"
        type="email"
        placeholder="Email"
        required={true}
      />
      <button type="submit">Subscribe</button>
    </form>
  );
};

export default EmailSignup;
