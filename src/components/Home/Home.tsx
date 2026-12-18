import Link from "next/link";
import CommandBar from "@/components/CommandBar";
import VisuallyHidden from "@/components/VisuallyHidden";
import useIsWindowsOrFirefox from "@/hooks/useIsWindowsOrFirefox.hook";
import styles from "./Home.module.css";

export default function Home({ numPosts }) {
  const isWindowsOrFirefox = useIsWindowsOrFirefox();

  return (
    <div>
      <h1 className={styles.h1}>Pete Millspaugh—programmer, writer</h1>

      <p className={styles.p}>
        I’m writing a <a href="https://dotcom.press">book</a> about internet
        domains and working at <a href="https://val.town">val.town</a>. This is
        my digital garden (my{" "}
        <em>
          <Link href="/about#garden">what</Link>?
        </em>
        ). Welcome! Contact me at pete@petemillspaugh.com.
      </p>

      <h2 className={styles.h2}>Writing</h2>
      <p className={styles.p}>
        There are {numPosts} things planted in{" "}
        <Link href="/garden">the garden</Link>—
        {isWindowsOrFirefox ? "ctrl" : "cmd"}+k to search. Here’s a selection
        from the garden, <em>WIRED</em> magazine, and elsewhere.
      </p>

      <h3 className={styles.h3}>Domains</h3>
      <ul className={styles.ul}>
        <li>
          <a href="https://www.wired.com/story/icann-top-level-domains-meow/">
            Top-level domains and the people who make them
          </a>{" "}
          <em>(WIRED)</em>
        </li>
        <li>
          <a href="https://www.dotcom.press/archive/going-once-going-twice">
            Going once, going twice
          </a>{" "}
        </li>
        <li>
          <a href="https://www.dotcom.press/archive/anguilla">
            You can’t spell Anguilla without AI
          </a>
        </li>
        <li>
          <a href="https://dotcom.press/tld-wiki">Top-level domain wiki</a>
        </li>
      </ul>

      <h3 className={styles.h3}>Programming</h3>
      <ul className={styles.ul}>
        <li>
          <a href="https://www.wired.com/story/justice-for-css/">
            Justice for CSS
          </a>{" "}
          <em>(WIRED)</em>
        </li>
        <li>
          <Link href="/the-nature-of-the-job">The nature of the job</Link>
        </li>
        <li>
          <a href="https://weeksofyour.life">Weeks of your life</a>
        </li>
        <li>
          <Link href="/edison-bulb">Edison bulb</Link>
        </li>
      </ul>

      <h3 className={styles.h3}>Concepts</h3>
      <ul className={styles.ul}>
        <li>
          <Link href="/my-next-next-next-job">My next, next, next job</Link>
        </li>
        <li>
          <Link href="/present-you">Present you</Link>
        </li>
        <li>
          <Link href="/think-small">Think small</Link>
        </li>
        <li>
          <Link href="/editorial-rigor">Editorial rigor</Link>
        </li>
      </ul>

      <h3 className={styles.h3}>Lists</h3>
      <ul className={styles.ul}>
        <li>
          <Link href="/bookshelf">Books</Link>
        </li>
        <li>
          <Link href="/words">Words</Link>
        </li>
        <li>
          <Link href="/shwords">Shwords</Link>
        </li>
        <li>
          <Link href="/talks">Talks</Link>
        </li>
      </ul>

      <h2 className={styles.h2}>Newsletter</h2>
      <p className={styles.p}>
        Subscribe to read <Link href="/garden?formats=Clipping">clippings</Link>{" "}
        from the garden every ~few months.
      </p>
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

      <CommandBar />
    </div>
  );
}
