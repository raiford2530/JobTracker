import { useNavigate, useOutletContext } from 'react-router'
import ApplicationForm from '../../components/ApplicationForm/ApplicationForm';

export default function NeApplication() {
    const { addApplication } = useOutletContext();
    const navigate = useNavigate();



    async function handleSubmit(newApplication) {
        await addApplication(newApplication);
        navigate('/applications');
    }

    const newApplication = {
        company: '',
        position: '',
        salary: null,
        status: '',
        dateApplied: null,
        jobUrl: null,
        notes: null
    }

    return <ApplicationForm onSubmit={handleSubmit} title='New Application' submitText="Add Application" application={newApplication} />
}