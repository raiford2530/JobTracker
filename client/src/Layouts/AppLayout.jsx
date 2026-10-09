import { Outlet } from 'react-router'
import { useState } from 'react'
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

  return (
    <div className={styles.appLayout}>
      <Sidebar />
      <main>
        <Outlet context={{ applications, setApplications }} />
      </main>
    </div>
  );
}