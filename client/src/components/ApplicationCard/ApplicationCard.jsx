import { useState } from 'react'
import styles from './ApplicationCard.module.css';
import Badge from '../Badge/Badge'
import utils from '../../utils'
import { Link } from 'react-router'
import ConfirmationModal from '../ConfirmationModal/ConfirmationModal'

export default function ApplicationCard({ application, onDelete, currentLocation }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState('');

    let appliedStatus = '';

    if ((application.status === 'Applied' ||
        application.status === 'Interview' ||
        application.status === 'Offer' ||
        application.status === 'Rejected')) {
        if (application.dateApplied) {

            appliedStatus = utils.convertDateToAbbreviatedString(application.dateApplied);
        } else {
            appliedStatus = 'Not Provided';
        }
    } else {
        appliedStatus = 'Not Yet Applied';
    }

    async function handleConfirmDelete() {
        setIsDeleting(true);
        setDeleteError('');

        try {
            await onDelete(application.id);

            setIsModalOpen(false);
        } catch (error) {
            setDeleteError(
                error.message || "Unable to delete application."
            );
        } finally {
            setIsDeleting(false);
        }
    }

    return (
        <div className={styles.applicationCard}>
            <div className={`flex column ${styles.company}`}>
                <p className={styles.companyHeader}>{application.company}</p>
                <p className={styles.subText}>{application.position}</p>
                <p className={styles.subText}>Applied Date: {appliedStatus}</p>
            </div>
            <div className={styles.badge}>
                <Badge status={application.status} className={styles.center} />
            </div>
            <div className={`flex ${styles.actionButtons}`}>
                <Link className={`btn primary btn-link ${styles.actionButton}`} to={`${application.id}/edit`} state={{ from: currentLocation.pathname }}>
                    Edit
                </Link>
                <button type="button" className={`btn danger ${styles.actionButton}`} onClick={() => setIsModalOpen(true)}>
                    Delete
                </button>
            </div>
            <ConfirmationModal
                isOpen={isModalOpen}
                title="Delete application?"
                message={`Are you sure you want to delete your application for ${application.position} at ${application.company}? This action cannot be undone.`}
                confirmText="Delete application"
                isConfirming={isDeleting}
                onConfirm={handleConfirmDelete}
                onCancel={() => setIsModalOpen(false)}
                errorTitle="Unable to delete application"
                errorMessage={deleteError}
                onDismissError={() => setDeleteError('')}
            />
        </div>
    )
}