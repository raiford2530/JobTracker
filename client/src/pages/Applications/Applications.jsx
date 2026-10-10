import { Link, useOutletContext } from 'react-router'
import ApplicationCard from '../../components/ApplicationCard/ApplicationCard'
import styles from './Applications.module.css'

export default function Applications() {
  const { applications, deleteApplication } = useOutletContext();


  return (
    <div className="applications">
      <div className={styles.applicationsHeader}>
        <h1>Applications</h1>
      </div>

      <div className={styles.applicationCardsContainer}>
        {
          applications.map((application) => (
            <ApplicationCard 
              key={application.id} 
              application={application}
              onDelete={deleteApplication} />
          ))
        }
        <div>
          <Link to="/applications/new" className={styles.addApplicationButton}>
            Add Application
          </Link>
        </div>
      </div>

    </div>
  )
}
