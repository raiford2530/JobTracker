import { useEffect, useRef } from "react";
import { Trash2, X } from "lucide-react";
import styles from "./ConfirmationModal.module.css";
import ErrorAlert from "../ErrorAlert/ErrorAlert";

export default function ConfirmationModal({
    isOpen,
    title,
    message,
    confirmText = "Confirm",
    isConfirming = false,
    onConfirm,
    onCancel,
    errorTitle,
    errorMessage,
    onDismissError
}) {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (isOpen && !dialog.open) {
            dialog.showModal();
        } else if (!isOpen && dialog.open) {
            dialog.close();
        }
    }, [isOpen]);

    return (
        <dialog
            ref={dialogRef}
            className={styles.modal}
            aria-labelledby="confirm-title"
            aria-describedby="confirm-message"
            onCancel={(event) => {
                event.preventDefault();

                if (!isConfirming) {
                    onCancel();
                }
            }}
        >
            <div className={styles.header}>
                <div className={styles.iconContainer}>
                    <Trash2 size={24} />
                </div>

                <button
                    type="button"
                    className={styles.closeButton}
                    onClick={onCancel}
                    disabled={isConfirming}
                    aria-label="Close confirmation"
                >
                    <X size={20} />
                </button>
            </div>

            <h2 id="confirm-title" className={styles.title}>
                {title}
            </h2>

            <p id="confirm-message" className={styles.message}>
                {message}
            </p>


            {errorMessage ?
                <div className={styles.errorContainer}>
                    <ErrorAlert
                        title={errorTitle}
                        message={errorMessage}
                        onDismiss={onDismissError} />
                </div> : null}


            <div className={styles.actions}>
                <button
                    type="button"
                    className={styles.cancelButton}
                    onClick={onCancel}
                    disabled={isConfirming}
                    autoFocus
                >
                    Cancel
                </button>

                <button
                    type="button"
                    className={styles.confirmButton}
                    onClick={onConfirm}
                    disabled={isConfirming}
                >
                    {isConfirming ? "Deleting..." : confirmText}
                </button>
            </div>
        </dialog>
    );
}