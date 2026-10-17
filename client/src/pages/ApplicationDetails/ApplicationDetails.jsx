import { Link, useParams, useOutletContext } from "react-router"
import styles from './ApplicationDetails.module.css'
import utils from '../../utils'

export default function ApplicationDetails() {

    const { applicationId } = useParams();
    const { applications } = useOutletContext();

    const application = applications.find(app => String(app.id) === applicationId)

    if(!application){
        return <p>Application not found.</p>
    }

    const dateFormatter = new Intl.DateTimeFormat('en-us', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    })

    return (
        <div className={styles.detailsContainer}>
            <section className={`${styles.headerSection} flex column`}>
                <div className="flex between">
                    <span className={styles.company}>{application.company}</span>
                    <span className={`${styles.badge} ${styles[application.status]}`}>{application.status}</span>
                </div>
                <p>{application.position}</p>
                <div className={styles.actions}>
                    <Link to="edit">
                        Edit
                    </Link>
                    <button>
                        Delete
                    </button>
                </div>
            </section>
            <hr />
            <section className={`flex column ${styles.detailsSection}`}>
                <h2>Application Details</h2>
                <div>
                    <div className={`flex ${styles.detailGroup}`}>
                        <div className={styles.labelGroup}>
                            <p className={styles.detailLabel}>Date Applied</p>
                            <p>{dateFormatter.format(application.dateApplied)}</p>
                        </div>
                        <div className={styles.labelGroup}>
                            <p className={styles.detailLabel}>Salary</p>
                            {application.salary ?
                                <p>{utils.formatAsCurrency(application.salary)}</p> :
                                <p>Not Provided</p>
                            }
                        </div>
                    </div>
                    <div className={`flex ${styles.detailGroup}`}>
                        <div className={styles.labelGroup}>
                            <p className={styles.detailLabel}>Status</p>
                            <p>{application.status}</p>
                        </div>
                        <div className={styles.labelGroup}>
                            <p className={styles.detailLabel}>Job Posting</p>
                            {application.jobUrl ?
                                <p><a href={application.jobUrl} target="_blank" rel="noreferrer">View Original Posting</a></p> :
                                <p>Not Provided</p>
                            }
                        </div>
                    </div>
                </div>
            </section>
            <hr />
            <section className={styles.notesSection}>
                <h2>Notes</h2>
                {application.notes ?
                    <p>{application.notes}</p> :
                    <p>Not Provided</p>
                }
            </section>
        </div>
    )
}