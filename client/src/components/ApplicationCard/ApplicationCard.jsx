import { useState } from 'react'
import styles from './ApplicationCard.module.css';
import Badge from '../Badge/Badge'
import utils from '../../utils'
import { Link } from 'react-router'

export default function ApplicationCard({ application, onDelete, currentLocation }) {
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

    async function deleteApplication(id) {
        var confirm = window.confirm("Are you sure you want to delete?");

        if (confirm) {
            try {
                setDeleteError('');
                await onDelete(id);
            } catch (error) {
                setDeleteError(error.message);
            }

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
                <Link to={`${application.id}`} className={`btn secondary btn-link ${styles.actionButton}`}>
                    Details
                </Link>
                <Link className={`btn primary btn-link ${styles.actionButton}`} to={`${application.id}/edit`} state={{from: currentLocation.pathname}}>
                    Edit
                </Link>
                <button type="button" className={`btn danger ${styles.actionButton}`} onClick={() => deleteApplication(application.id)}>
                    Delete
                </button>
            </div>
            {deleteError && <p>{deleteError}</p>}
        </div>
    )
}