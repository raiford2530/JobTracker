import { CloudOff, RefreshCw } from "lucide-react";
import styles from "./ErrorState.module.css";

export default function ErrorState({ title, message, onRetry }) {
    return (
        <div className={styles.container}>
            <div className={styles.iconContainer}>
                <CloudOff size={32} />
            </div>

            <h2 className={styles.title}>{title}</h2>

            <p className={styles.message}>{message}</p>

            {onRetry && (
                <button
                    type="button"
                    className="btn primary"
                    onClick={onRetry}
                >
                    <RefreshCw size={16} />
                    Try Again
                </button>
            )}
        </div>
    );
}