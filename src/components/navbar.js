import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <ul className={styles.navList}>
        <li className={styles.navItem}>
          <Link href="/">
            <div className={styles.navLink}>Home</div>
          </Link>
        </li>
        <li className={styles.navItem}>
          <Link href="/about">
            <div className={styles.navLink}>About</div>
          </Link>
        </li>
        <li className={styles.navItem}>
          <Link href="/skills">
            <div className={styles.navLink}>Skills</div>
          </Link>
        </li>
        <li className={styles.navItem}>
          <Link href="/contact">
            <div className={styles.navLink}>Contact</div>
          </Link>
        </li>
        <li className={styles.navItem}>
          <Link href="/products/1">
            <div className={styles.navLink}>Product 1</div>
          </Link>
        </li>
        <li className={styles.navItem}>
          <Link href="/404-test">
            <div className={styles.navLink}>404 Test</div>
          </Link>
        </li>
        <li className={styles.navItem}>
          <Link href="/error">
            <div className={styles.navLink}>Error Test</div>
          </Link>
        </li>
      </ul>
    </nav>
  );
}