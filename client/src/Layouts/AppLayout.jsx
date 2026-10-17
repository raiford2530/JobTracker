import { Outlet } from 'react-router'
import { useState, useEffect } from 'react'
import APPLICATIONS from '../sampledata/data'
import Sidebar from '../components/Sidebar/Sidebar'
import styles from './AppLayout.module.css'
import utils from '../utils.js'

export default function AppLayout() {

  const [applications, setApplications] = useState(() => {
    const savedApplications = localStorage.getItem('applications');

    if (savedApplications) {
      let parsedApplications = JSON.parse(savedApplications);
      parsedApplications = parsedApplications.map(app => 
        {
          app.dateApplied = utils.convertToDate(app.dateApplied);
          app.salary = utils.convertToNumber(app.salary);
          return app;
        });

      let newApplications = parsedApplications;

      return parsedApplications;
    }

    return APPLICATIONS;
  });

  useEffect(() => {
    localStorage.setItem('applications', JSON.stringify(applications));
  }, [applications]);

  function addApplication(application){
    setApplications(prevApplications => [...prevApplications, application]);
  }

  function updateApplication(updatedApplication){
    setApplications(prevApplications => {
      return prevApplications.map(application => 
        application.id === updatedApplication.id ?
        updatedApplication :
        application
      )
    })
  }

  function deleteApplication(id){
    setApplications(prevApplications => { 
      return prevApplications.filter(application => application.id !== id);
   
    })
  }

  const appContext = {
    applications,
    addApplication,
    updateApplication,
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