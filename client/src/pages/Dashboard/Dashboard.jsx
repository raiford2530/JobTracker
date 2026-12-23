import { useEffect, useState } from "react"
import { api } from "../../api/applicationsApi"
import styles from './Dashboard.module.css'
import utils from '../../utils'
import DashboardCard from "../../components/DashboardCard/DashboardCard"
import { Link } from "react-router"
import Badge from "../../components/Badge/Badge"
import { Plus } from 'lucide-react'
import ErrorState from "../../components/ErrorState/ErrorState"
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner"


const statuses = ['Saved', 'Applied', 'Interview', 'Offer', 'Rejected'];

export default function Dashboard() {
    const [dashboardData, setDashboardData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    async function loadDashboardData() {
        setError('');

        try {
            setIsLoading(true);
            const dashboard = await api.getDashboard();
            setDashboardData(dashboard);
        } catch (error) {
            setError(error.message);
        } finally {
            setIsLoading(false);
        }

    }
    useEffect(() => {
        loadDashboardData();
    }, [])

    if (isLoading) {
        return (
            <LoadingSpinner size={64}/>            
        );
    }

    if (error) {
        return (
            <ErrorState
                title="Unable to load Dashboard"
                message={error}
                onRetry={loadDashboardData}
            />
        )
    }

    return <div>
        <div className={styles.pageHeader}>
            <h2 className="page-title">Dashboard</h2>
            <Link to="/applications/new" className={styles.addApplicationButton}>
                <Plus size={20} />
                Add <span>Application</span>
            </Link>
        </div>
        <div className={styles.dashboardGrid}>
            <DashboardCard status="Total" count={dashboardData.totalCount} />
            {statuses.map((s, i) => {
                let currentStatus = dashboardData.statusCounts.find(x => x.status === s);
                return <DashboardCard key={i} status={currentStatus ? currentStatus.status : s} count={currentStatus ? currentStatus.count : 0} />
            })}
        </div>
        <section className={styles.card}>
            <header className={styles.header}>
                <h2 id="recent-applications">Recent Applications</h2>
                <Link to="/applications" className={styles.viewAllLink}>View all applications</Link>
            </header>

            {dashboardData.recentApplications.length === 0 ? (
                <p className={styles.empty}>No applications submitted yet.</p>
            ) : (
                <div className={styles.tableWrapper}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th scope="col">Company</th>
                                <th scope="col">Position</th>
                                <th scope="col">Status</th>
                                <th scope="col">Date applied</th>
                            </tr>
                        </thead>
                        <tbody>
                            {dashboardData.recentApplications.map((application) => (
                                <tr key={application.id}>
                                    <td>
                                        <Link to={`/applications/${application.id}`} className={styles.company}>
                                            {application.company}
                                        </Link>
                                    </td>
                                    <td>{application.position}</td>
                                    <td>
                                        <Badge status={application.status} />
                                    </td>
                                    <td>{application.dateApplied ? utils.convertDateToAbbreviatedString(application.dateApplied) : '-'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </section>


    </div>
}