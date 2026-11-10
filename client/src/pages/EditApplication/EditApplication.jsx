import { useNavigate, useParams, useOutletContext } from 'react-router'
import utils from '../../utils'
import { useState, useEffect } from 'react';
import { api } from '../../api/applicationsApi'

export default function EditApplication() {
    const { applicationId } = useParams();
    const [application, setApplication] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [showDateApplied, setShowDateApplied] = useState(null);
    const [submitError, setSubmitError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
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

    if (isLoading) {
        return <p>Application loading...</p>
    }

    if (error) {
        return <p>{error}</p>
    }

    if (!application) {
        return <p>Application not found.</p>
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setSubmitError('');
        setIsSubmitting(true);

        try {
            const formData = new FormData(event.currentTarget);
            const formValues = Object.fromEntries(formData);
            const updatedApplication = {
                ...formValues,
                salary: utils.convertToNumber(formValues.salary),
                dateApplied: formValues.dateApplied === '' || !showDateApplied ? null : formValues.dateApplied,
                jobUrl: formValues.jobUrl === '' ? null : formValues.jobUrl,
                notes: formValues.notes === '' ? null : formValues.notes
            }

            await updateApplication(application.id, updatedApplication);

            navigate('/applications');
        } catch (error) {
            setSubmitError(error.message);
        } finally {
            setIsSubmitting(false);
        }
    }

    function onStatusChange(event) {
        const value = event.target.value;
        if (value !== 'Saved') {
            setShowDateApplied(true);
        } else {
            setShowDateApplied(false);
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            {submitError && <p>{submitError}</p>}
            <h2>Edit {application.company}</h2>
            <div>
                <label htmlFor="company">Company</label>
                <input type="text" name="company" id="company" required defaultValue={application.company} />
            </div>
            <div>
                <label htmlFor="position">Position</label>
                <input type="text" name="position" id="position" required defaultValue={application.position} />
            </div>
            <div>
                <label htmlFor="salary">Salary</label>
                <input type="number" name="salary" id="salary" defaultValue={application.salary ?? ""} />
            </div>
            {(showDateApplied || showDateApplied == null) && <div>
                <label htmlFor="dateApplied">Date Applied</label>
                <input type="date" name="dateApplied" id="dateApplied" defaultValue={application.dateApplied ?? ""} />
            </div>}
            <div>
                <label htmlFor="status">Status</label>
                <select name="status" id="status" required defaultValue={application.status} onChange={onStatusChange}>
                    <option value="" disabled>Select Status</option>
                    <option value="Applied">Applied</option>
                    <option value="Saved">Saved</option>
                    <option value="Interview">Interview</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Rejected</option>
                </select>
            </div>
            <div>
                <label htmlFor="jobUrl">Job URL</label>
                <input type="url" name="jobUrl" id="jobUrl" defaultValue={application.jobUrl ?? ""} />
            </div>
            <div>
                <label htmlFor="notes">Notes</label>
                <textarea name="notes" id="notes" placeholder="Notes" defaultValue={application.notes ?? ""}></textarea>
            </div>
            <button className="btn primary" type="submit" disabled={isSubmitting}>Save Application</button>
        </form>
    )
}