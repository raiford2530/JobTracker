import { Link, useOutletContext } from 'react-router'
import { useEffect } from 'react'
import ApplicationCard from '../../components/ApplicationCard/ApplicationCard'
import styles from './Applications.module.css'

export default function Applications() {
  const { applications, handleDeleteApplication } = useOutletContext();

  useEffect(() => {
    localStorage.setItem('applications', JSON.stringify(applications));
  }, [applications]);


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
              onDelete={handleDeleteApplication} />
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
