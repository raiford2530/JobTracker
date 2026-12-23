import { useState } from 'react'
import { Link, useOutletContext } from 'react-router'
import ApplicationCard from '../../components/ApplicationCard/ApplicationCard'
import styles from './Applications.module.css'
import { Plus } from 'lucide-react'
import { useLocation } from 'react-router'
import ErrorState from '../../components/ErrorState/ErrorState'
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner'

function sortApplications(applications, sortBy) {
  const sortedApplications = [...applications];

  switch (sortBy) {
    case 'newest':
      return sortedApplications.sort((a, b) => {
        if (a.dateApplied == null && b.dateApplied == null ||
          a.dateApplied == b.dateApplied) {
          return 0;
        }
        if (a.dateApplied == null) return 1;
        if (b.dateApplied == null) return -1;

        return a.dateApplied < b.dateApplied ? 1 : -1
      });
    case 'oldest':
      return sortedApplications.sort((a, b) => {
        if (a.dateApplied == null && b.dateApplied == null ||
          a.dateApplied == b.dateApplied) {
          return 0;
        }
        if (a.dateApplied == null) return 1;
        if (b.dateApplied == null) return -1;

        return a.dateApplied > b.dateApplied ? 1 : -1
      });
    case 'companyAsc':
      return sortedApplications.sort((a, b) => a.company.localeCompare(b.company));
    case 'companyDesc':
      return sortedApplications.sort((a, b) => b.company.localeCompare(a.company));
    case 'salaryAsc':
      return sortedApplications.sort((a, b) => {
        if (a.salary == null && b.salary == null ||
          a.salary == b.salary) {
          return 0;
        }
        if (a.salary == null) return 1;
        if (b.salary == null) return -1;

        return a.salary - b.salary;
      });
    case 'salaryDesc':
      return sortedApplications.sort((a, b) => {
        if (a.salary == null && b.salary == null ||
          a.salary == b.salary) {
          return 0;
        }
        if (a.salary == null) return 1;
        if (b.salary == null) return -1;

        return b.salary - a.salary;
      });
    default:
      return sortedApplications;
  }
}

export default function Applications() {
  const { applications, deleteApplication, loading, error } = useOutletContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const location = useLocation();

  if (loading) {
    return (
      <LoadingSpinner
        size={64}
      />
    )
  }

  if (error) {
    return (
      <ErrorState
        title="Unable to load applications."
        message={error}
        onRetry={() => {}}/>
    )
  }

  function handleSearchChange(event) {
    const value = event.target.value;
    setSearchTerm(value);
  }

  function handleStatusFilterChange(event) {
    const value = event.target.value;
    setStatusFilter(value);
  }

  function handleSortChange(event) {
    const value = event.target.value;
    setSortBy(value);
  }

  const search = searchTerm.trim().toLowerCase();

  const filteredApplications = applications.filter(application => {
    const matchesSearch = application.company.toLowerCase().includes(search) ||
      application.position.toLowerCase().includes(search);

    const matchesFilter = statusFilter === 'All' || application.status === statusFilter;

    return matchesSearch && matchesFilter;
  });

  const sortedApplications = sortApplications(filteredApplications, sortBy);

  return (
    <div>
      <header className={styles.applicationsHeader}>
        <h2>Applications</h2>
        <Link to="new" state={{from: location.pathname}}>
          <Plus size={20} />
        </Link>
      </header>
      <div className={styles.filterSearch}>
        <input type="search" onChange={handleSearchChange} className={`${styles.control} ${styles.searchBar}`}
          placeholder='Search company or position' value={searchTerm} />
        <select className={styles.control} onChange={handleStatusFilterChange} value={statusFilter}>
          <option value="All">All Statuses</option>
          <option value="Saved">Saved</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
        <select className={styles.control} onChange={handleSortChange} value={sortBy}>
          <option value="newest">Newest Applied</option>
          <option value="oldest">Oldest Applied</option>
          <option value="companyAsc">Company A-Z</option>
          <option value="companyDesc">Company Z-A</option>
          <option value="salaryDesc">Salary High-Low</option>
          <option value="salaryAsc">Salary Low-High</option>
        </select>
      </div>
      <div className={styles.applicationCardsContainer}>
        {applications.length === 0 && <p>No applications yet</p>}
        {(applications.length > 0 && sortedApplications.length > 0) &&

          sortedApplications.map((application) => (
            <ApplicationCard
              key={application.id}
              application={application}
              onDelete={deleteApplication}
              currentLocation = {location} />
          ))}
        {(applications.length > 0 && sortedApplications.length === 0) && <p>No applications were found based on the search and filter criteria.</p>}
      </div>
    </div>
  )
}
