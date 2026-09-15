import { useState } from 'react'
import ApplicationCard from '../../components/ApplicationCard/ApplicationCard'
import styles from './Applications.module.css'
import { Link } from 'react-router'

export default function Applications() {
  const [applications, setApplications] = useState([

    {
      id: 1,
      company: "Microsoft",
      position: "Software Engineer",
      status: "Applied",
    },
    {
      id: 2,
      company: "Amazon",
      position: "Software Engineer II",
      status: "Applied",
    },
    {
      id: 3,
      company: "Google",
      position: "Software Engineer III",
      status: "Applied",
    },
  ]);

  return (
    <div className="applications">
      <h1>Applications</h1>
      <div className={styles.applicationCardsContainer}>
        {
          applications.map((application) => (
            <ApplicationCard key={application.id} application={application} />
          ))
        }
      </div>
      <div>
        <Link to="/applications/new">
          <button className={styles.addApplicationButton}>Add Application</button>
        </Link>
      </div>
    </div>
  )
}
