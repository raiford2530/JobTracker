import styles from "./LoadingSpinner.module.css";

export default function LoadingSpinner({
    message = "Loading...",
    size = 32
}) {
    return (
        <div className={styles.container} role="status">
            <div
                className={styles.spinner}
                style={{ width: size, height: size }}
                aria-hidden="true"
            />

            {message && (
                <span className={styles.message}>{message}</span>
            )}
        </div>
    );
}