import { useNavigate, useParams, useOutletContext, useLocation } from 'react-router'
import { useState, useEffect } from 'react';
import { api } from '../../api/applicationsApi'
import ApplicationForm from '../../components/ApplicationForm/ApplicationForm';

export default function EditApplication() {
    const { applicationId } = useParams();
    const [application, setApplication] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const { updateApplication } = useOutletContext();
    const navigate = useNavigate();


    useEffect(() => {

        async function loadApplication() {
            try {
                setIsLoading(true);
                setError('');
                const id = Number(applicationId);
                const existingApplication = await api.getApplicationById(id)
                setApplication(existingApplication);

            } catch (error) {
                setError(error.message);
            } finally {
                setIsLoading(false);
            }
        }

        loadApplication();
    }, [applicationId])

    const location = useLocation();
    const previousPath = location.state?.from || '/';

    if (isLoading) {
        return <p>Application loading...</p>
    }

    if (error) {
        return <p>{error}</p>
    }

    if (!application) {
        return <p>Application not found.</p>
    }

    async function handleSubmit(updatedApplication) {
        await updateApplication(application.id, updatedApplication);
        navigate('/applications');
    }


    return <ApplicationForm onSubmit={handleSubmit} prevLocation={previousPath} title={`Edit ${application.company}`} submitText='Save Application' application={application} />


}