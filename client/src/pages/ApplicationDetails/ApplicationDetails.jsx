import { useState, useEffect } from "react";
import { Link, useParams, useOutletContext, useNavigate } from "react-router"
import styles from './ApplicationDetails.module.css'
import utils from '../../utils'
import Badge from '../../components/Badge/Badge'
import { api } from '../../api/applicationsApi'

const dateFormatter = new Intl.DateTimeFormat('en-us', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
})

export default function ApplicationDetails() {

    const { applicationId } = useParams();
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [application, setApplication] = useState(null);
    const { deleteApplication } = useOutletContext();
    const [deleteError, setDeleteError] = useState('');
    const navigate = useNavigate();


    useEffect(() => {

        async function loadApplication() {
            try {
                setIsLoading(true);
                setError('');
                const id = Number(applicationId);
                const existingApplication = await api.getApplicationById(id)
                setApplication(existingApplication);
            } catch (error) {
                setError(error.message);
            } finally {
                setIsLoading(false);
            }
        }

        loadApplication();
    }, [applicationId])

    if (isLoading) {
        return <p>Application loading...</p>
    }

    if (error) {
        return <p>{error}</p>
    }


    if (!application) {
        return <p>Application not found.</p>
    }

    async function deleteApplicationHandler() {
        var confirm = window.confirm("Are you sure you want to delete?");

        if (confirm) {
            try {
                const appId = Number(applicationId);
                setDeleteError('');
                await deleteApplication(appId);
                navigate("/applications")
            } catch (error) {
                setDeleteError(error.message);
            }

        }
    }

    const dateApplied = utils.convertToDate(application.dateApplied);

    return (
        <div className={styles.detailsContainer}>
            {deleteError && <p>{deleteError}</p>}
            <section className={`${styles.headerSection} flex column`}>
                <div className="flex between">
                    <span className={styles.company}>{application.company}</span>
                    <Badge status={application.status} />
                </div>
                <p>{application.position}</p>
                <div className={styles.actions}>
                    <Link to="edit" className="btn primary btn-link">
                        Edit
                    </Link>
                    <button className="btn danger" onClick={deleteApplicationHandler}>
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
                            <p>{dateApplied == null ? 'Not Provided' : dateFormatter.format(dateApplied)}</p>
                        </div>
                        <div className={styles.labelGroup}>
                            <p className={styles.detailLabel}>Salary</p>
                            {application.salary != null ?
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