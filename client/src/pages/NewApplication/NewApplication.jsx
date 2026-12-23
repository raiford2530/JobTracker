import { useNavigate, useOutletContext, useLocation } from 'react-router'
import ApplicationForm from '../../components/ApplicationForm/ApplicationForm';

export default function NewApplication() {
    const { addApplication } = useOutletContext();
    const navigate = useNavigate();



    async function handleSubmit(newApplication) {
        await addApplication(newApplication);
        navigate('/applications');
    }

    const location = useLocation();
    const previousPath = location.state?.from || '/';
    const newApplication = {
        company: '',
        position: '',
        salary: null,
        status: '',
        dateApplied: null,
        jobUrl: null,
        notes: null
    }

    return <ApplicationForm 
                onSubmit={handleSubmit} 
                prevLocation={previousPath} 
                title='New Application' 
                submitText="Add Application" 
                application={newApplication} />
}