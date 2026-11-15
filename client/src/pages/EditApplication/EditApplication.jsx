import { useNavigate, useParams, useOutletContext } from 'react-router'
import utils from '../../utils'
import { useState, useEffect } from 'react';
import { api } from '../../api/applicationsApi'
import { validateApplication } from '../../validator';

export default function EditApplication() {
    const { applicationId } = useParams();
    const [application, setApplication] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [validationErrors, setValidationErrors] = useState({});
    const [showDateApplied, setShowDateApplied] = useState(false);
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

                if (existingApplication){
                    setShowDateApplied(existingApplication.status !== 'Saved');
                }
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

    function clearValidationError(event) {
        const fieldName = event.target.name;

        setValidationErrors(prevErrors => {
            if (!prevErrors[fieldName]) {
                return prevErrors;
            }

            const updatedErrors = { ...prevErrors };
            delete updatedErrors[fieldName];

            return updatedErrors;
        });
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

            const errors = validateApplication(updatedApplication);

            setValidationErrors(errors);

            if (Object.keys(errors).length > 0) {
                return;
            }

            await updateApplication(application.id, updatedApplication);

            navigate('/applications');
        } catch (error) {
            if(error.validationErrors){
                setValidationErrors(error.validationErrors);
            }else {
                setSubmitError(error.message);
            }
        } finally {
            setIsSubmitting(false);
        }
    }

    function onStatusChange(event) {
        const value = event.target.value;
        
        setShowDateApplied(value !== 'Saved');

        clearValidationError(event);
    }
 
    return (
        <form onSubmit={handleSubmit} noValidate>
            {submitError && <p>{submitError}</p>}
            <h2>Edit {application.company}</h2>
            <div>
                <label htmlFor="company">Company</label>
                <input type="text" name="company" id="company" required defaultValue={application.company} onChange={clearValidationError} />
                {validationErrors.company && <span className="validation-error">{validationErrors.company}</span>}
            </div>
            <div>
                <label htmlFor="position">Position</label>
                <input type="text" name="position" id="position" required defaultValue={application.position} onChange={clearValidationError}/>
                {validationErrors.position && <span className="validation-error">{validationErrors.position}</span>}
            </div>
            <div>
                <label htmlFor="salary">Salary</label>
                <input type="number" name="salary" id="salary" defaultValue={application.salary ?? ""} onChange={clearValidationError}/>
                {validationErrors.salary && <span className="validation-error">{validationErrors.salary}</span>}
            </div>
            {showDateApplied && <div>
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
                {validationErrors.status && <span className="validation-error">{validationErrors.status}</span>}
            </div>
            <div>
                <label htmlFor="jobUrl">Job URL</label>
                <input type="url" name="jobUrl" id="jobUrl" defaultValue={application.jobUrl ?? ""} onChange={clearValidationError}/>
                {validationErrors.jobUrl && <span className="validation-error">{validationErrors.jobUrl}</span>}
            </div>
            <div>
                <label htmlFor="notes">Notes</label>
                <textarea name="notes" id="notes" placeholder="Notes" defaultValue={application.notes ?? ""} onChange={clearValidationError}></textarea>
                {validationErrors.notes && <span className="validation-error">{validationErrors.notes}</span>}
            </div>
            <button className="btn primary" type="submit" disabled={isSubmitting}>Save Application</button>
        </form>
    )
}