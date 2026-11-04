import styles from './ApplicationCard.module.css';
import Badge from '../Badge/Badge'
import utils from '../../utils'
import {Link} from 'react-router'

export default function ApplicationCard({ application, onDelete }) {

        const appliedStatus = application.status === 'Applied' ||
            application.status === 'Interview' ||
            application.status === 'Offer' ||
            application.status === 'Rejected' && 
            application.dateApplied ?
            <p className={styles.subText}>Applied: {utils.convertDateToAbbreviatedString(application.dateApplied)}</p> :
            <p className={styles.subText}>Not Yet Applied</p>;
        
        return (
        <div className={`flex ${styles.applicationCard}`}>
            <div className={`flex column ${styles.company}`}>
                <p className={styles.companyHeader}>{application.company}</p>
                <p className={styles.subText}>{application.position}</p>
                {appliedStatus}
            </div>
            <div className={styles.badge}>
                <Badge status={application.status} className={styles.center}/>
            </div>
            <div className={`flex ${styles.actionButtons}`}>
                <Link to={`${application.id}`}>
                    Details
                </Link>
                <button onClick={() => onDelete(application.id)}>
                    Delete
                </button>
                <Link to={`${application.id}/edit`}>
                    Edit
                </Link>
            </div>
        </div>
        )
    }