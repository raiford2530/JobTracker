import styles from './ApplicationCard.module.css';
import {Link} from 'react-router'

export default function ApplicationCard({ application, onDelete }) {
        return (
        <div className={styles.applicationCard}>
            <div>
                <h2>{application.company}</h2>
                <p>{application.position}</p>
                <p>Status: {application.status}</p>
            </div>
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
        )
    }