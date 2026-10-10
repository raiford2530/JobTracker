import { Outlet } from 'react-router'
import { useState, useEffect } from 'react'
import APPLICATIONS from '../sampledata/data'
import Sidebar from '../components/Sidebar/Sidebar'
import styles from './AppLayout.module.css'

export default function AppLayout() {

  const [applications, setApplications] = useState(() => {
    const savedApplications = localStorage.getItem('applications');

    if (savedApplications) {
      return JSON.parse(savedApplications);
    }

    return APPLICATIONS;
  });

  useEffect(() => {
    localStorage.setItem('applications', JSON.stringify(applications));
  }, [applications]);

  function addApplication(application){
    setApplications(prevApplications => [...prevApplications, application]);
  }

  function deleteApplication(id){
    setApplications(prevApplications => { 
      return prevApplications.filter(application => application.id !== id);
   
    })
  }

  const appContext = {
    applications,
    addApplication,
    deleteApplication
  }

  return (
    <div className={styles.appLayout}>
      <Sidebar />
      <main>
        <Outlet context={appContext} />
      </main>
    </div>
  );
}