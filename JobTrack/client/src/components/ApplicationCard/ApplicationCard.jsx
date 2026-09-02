import styles from './ApplicationCard.module.css';

export default function ApplicationCard({ application }) {
        return (
        <div className={styles.applicationCard}>
            <h2>{application.company}</h2>
            <p>{application.position}</p>
            <p>Status: {application.status}</p>
        </div>
        )
    }