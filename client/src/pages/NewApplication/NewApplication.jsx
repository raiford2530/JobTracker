import { useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router'
import utils from '../../utils'
import { validateApplication } from '../../validator';

export default function NewApplication() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");
    const [validationErrors, setValidationErrors] = useState({});
    const [showDateApplied, setShowDateApplied] = useState(false);
    const { addApplication } = useOutletContext();
    const navigate = useNavigate();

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

        setSubmitError("");

        const formData = new FormData(event.currentTarget);
        const newApplication = {
            ...Object.fromEntries(formData.entries()),
        }

        newApplication.salary = utils.convertToNumber(newApplication.salary);
        newApplication.dateApplied = newApplication.dateApplied == null ||
            newApplication.dateApplied.trim() === '' ? null : newApplication.dateApplied;
        newApplication.jobUrl = newApplication.jobUrl === '' ? null : newApplication.jobUrl;
        newApplication.notes = newApplication.notes === '' ? null : newApplication.notes;

        const errors = validateApplication(newApplication);

        setValidationErrors(errors);

        if (Object.keys(errors).length > 0) {
            return;
        }

        try {
            setIsSubmitting(true);
            await addApplication(newApplication);

            navigate('/applications');
        } catch (error) {
            if(error.validationErrors){
                setValidationErrors(error.validationErrors);
            }else{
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
            <h2>New Application</h2>
            <div>
                <label htmlFor="company">Company</label>
                <input type="text" name="company" id="company" onChange={clearValidationError}/>
                {validationErrors.company && <span className="validation-error">{validationErrors.company}</span>}
            </div>
            <div>
                <label htmlFor="position">Position</label>
                <input type="text" name="position" id="position" required onChange={clearValidationError}/>
                {validationErrors.position && <span className="validation-error">{validationErrors.position}</span>}
            </div>
            <div>
                <label htmlFor="salary">Salary</label>
                <input type="number" name="salary" id="salary" onChange={clearValidationError}/>
                {validationErrors.salary && <span className="validation-error">{validationErrors.salary}</span>}
            </div>
            {showDateApplied && <div>
                <label htmlFor="dateApplied">Date Applied</label>
                <input type="date" name="dateApplied" id="dateApplied" />
            </div>}
            <div>
                <label htmlFor="status">Status</label>
                <select name="status" id="status" required defaultValue="" onChange={onStatusChange}>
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
                <input type="url" name="jobUrl" id="jobUrl" onChange={clearValidationError}/>
                {validationErrors.jobUrl && <span className="validation-error">{validationErrors.jobUrl}</span>}
            </div>
            <div>
                <label htmlFor="notes">Notes</label>
                <textarea name="notes" id="notes" placeholder="Notes" onChange={clearValidationError}></textarea>
                {validationErrors.notes && <span className="validation-error">{validationErrors.notes}</span>}
            </div>
            <button type="submit" disabled={isSubmitting}>Add Application</button>

        </form>
    )
}