import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.brandWrap}>
        <div className={styles.logo}>JT</div>
        <div>
          <h1 className={styles.title}>JobTrack</h1>
        </div>
      </div>
    </header>
  );
}