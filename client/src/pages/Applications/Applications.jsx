import { useState } from 'react'
import { Link, useOutletContext } from 'react-router'
import ApplicationCard from '../../components/ApplicationCard/ApplicationCard'
import styles from './Applications.module.css'

export default function Applications() {
  const { applications, deleteApplication } = useOutletContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  function handleSearchChange(event){
    const value = event.target.value;
    setSearchTerm(value);
  }

  function handleStatusFilterChange(event){
    const value = event.target.value;
    setStatusFilter(value);
  }

  const search = searchTerm.trim().toLowerCase();

  const filteredApplications = applications.filter(application => {
    const matchesSearch = application.company.toLowerCase().includes(search) || 
      application.position.toLowerCase().includes(search);

    const matchesFilter = statusFilter === 'all' || application.status === statusFilter;
      
    return matchesSearch && matchesFilter;
  });


  return (
    <div className="applications">
      <div className={`flex ${styles.filterSearch}`}>
        <input type="search" onChange={handleSearchChange} className={styles.searchBar}
        placeholder='Search company or position' value={searchTerm}/> 
        <select className={styles.filter} onChange={handleStatusFilterChange} value={statusFilter}>
          <option value="all">All Statuses</option>
          <option value="saved">Saved</option>
          <option value="applied">Applied</option>
          <option value="interview">Interview</option>
          <option value="offer">Offer</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div className={styles.applicationsHeader}>
        <h1>Applications</h1>
      </div>

      <div className={styles.applicationCardsContainer}>
        { filteredApplications.length > 0 ?

          filteredApplications.map((application) => (
            <ApplicationCard 
              key={application.id} 
              application={application}
              onDelete={deleteApplication} />
          )) :
          <p>No applications were found based on the search and filter criteria.</p>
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
