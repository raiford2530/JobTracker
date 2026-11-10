import { Outlet } from 'react-router'
import { useState, useEffect } from 'react'
import Sidebar from '../components/Sidebar/Sidebar'
import styles from './AppLayout.module.css'
import { api } from '../api/applicationsApi.js'

export default function AppLayout() {

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadApplications(){
      try{
        const loadedApplications = await api.getApplications();
        console.log(loadApplications);
        setApplications(loadedApplications);
      }catch(error){
        console.log(error);
        setError(error.message);
      }finally{
        setLoading(false);
      }
    }

    loadApplications();

  }, []);

  async function addApplication(application){
    try{
      const newApplication = await api.createApplication(application);
      setApplications(prevApplications => [...prevApplications, newApplication]);
      return newApplication;
    }catch(error){
      setError(error.message);
      throw error;
    }
  }

  async function updateApplication(id, updatedApplication){
    const updatedApplicationDto = await api.updateApplication(id, updatedApplication)
    setApplications(prevApplications => {
      return prevApplications.map(application => 
        application.id === id ?
        updatedApplicationDto :
        application
      )
    })

    return updatedApplicationDto;
  }

  async function deleteApplication(id){
      await api.deleteApplication(id);
      setApplications(prevApplications => { 
        return prevApplications.filter(application => application.id !== id)
      });
  }

  const appContext = {
    applications,
    error,
    loading,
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