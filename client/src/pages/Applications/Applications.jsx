import { useState } from 'react'
import { Link, useOutletContext } from 'react-router'
import ApplicationCard from '../../components/ApplicationCard/ApplicationCard'
import styles from './Applications.module.css'

function sortApplications(applications, sortBy){
  const sortedApplications = [...applications];

  switch(sortBy){
    case 'newest': 
      return sortedApplications.sort((a,b) => b.dateApplied - a.dateApplied);
    case 'oldest': 
      return sortedApplications.sort((a,b) => a.dateApplied - b.dateApplied);
    case 'companyAsc': 
      return sortedApplications.sort((a,b) => a.company.localeCompare(b.company));
    case 'companyDesc': 
      return sortedApplications.sort((a,b) => b.company.localeCompare(a.company));
    case 'salaryAsc': 
      return sortedApplications.sort((a,b) => {
        if(a.salary == null) return 1;
        if(b.salary == null) return -1;

        return a.salary - b.salary;
      });
    case 'salaryDesc': 
      return sortedApplications.sort((a,b) => {
        if(a.salary == null) return 1;
        if(b.salary == null) return -1;

        return b.salary - a.salary;
    });
    default:
      return sortedApplications;
  }
}

export default function Applications() {
  const { applications, deleteApplication } = useOutletContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  function handleSearchChange(event){
    const value = event.target.value;
    setSearchTerm(value);
  }

  function handleStatusFilterChange(event){
    const value = event.target.value;
    setStatusFilter(value);
  }

  function handleSortChange(event){
    const value = event.target.value;
    setSortBy(value);
  }

  const search = searchTerm.trim().toLowerCase();

  const filteredApplications = applications.filter(application => {
    const matchesSearch = application.company.toLowerCase().includes(search) || 
      application.position.toLowerCase().includes(search);

    const matchesFilter = statusFilter === 'all' || application.status === statusFilter;
      
    return matchesSearch && matchesFilter;
  });

  const sortedApplications = sortApplications(filteredApplications, sortBy);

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
        <select className={styles.filter} onChange={handleSortChange} value={sortBy}>
          <option value="newest">Newest Applied</option>
          <option value="oldest">Oldest Applied</option>
          <option value="companyAsc">Company A-Z</option>
          <option value="companyDesc">Company Z-A</option>
          <option value="salaryDesc">Salary High-Low</option>
          <option value="salaryAsc">Salary Low-High</option>
        </select>
      </div>

      <div className={styles.applicationsHeader}>
        <h1>Applications</h1>
      </div>

      <div className={styles.applicationCardsContainer}>
        { sortedApplications.length > 0 ?

          sortedApplications.map((application) => (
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
