import { CircleAlert, X } from "lucide-react";
import styles from "./ErrorAlert.module.css";

export default function ErrorAlert({ title, message, onDismiss }) {
    if (!message) return null;

    return (
        <div className={styles.alert}>
            <CircleAlert className={styles.icon} size={20} />

            <div className={styles.content}>
                {title && (
                    <div className={styles.title}>{title}</div>
                )}

                <p className={styles.message}>{message}</p>
            </div>

            {onDismiss && (
                <button
                    type="button"
                    className={styles.dismissButton}
                    onClick={onDismiss}
                    aria-label="Dismiss error"
                >
                    <X size={18} />
                </button>
            )}
        </div>
    );
}