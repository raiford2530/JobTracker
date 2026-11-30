import { useState } from "react";
import { validateApplication } from '../../validator';
import utils from '../../utils.js'

export default function ApplicationForm({ application, title, submitText, onSubmit }) {

    const [validationErrors, setValidationErrors] = useState({});
    const [showDateApplied, setShowDateApplied] = useState(application.status && application.status != 'Saved');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState('');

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

        const formData = new FormData(event.currentTarget);
        const formApplication = {
            ...Object.fromEntries(formData.entries()),
        }

        formApplication.salary = utils.convertToNumber(formApplication.salary);
        formApplication.dateApplied = formApplication.dateApplied == null ||
            formApplication.dateApplied.trim() === '' ? null : formApplication.dateApplied;
        formApplication.jobUrl = formApplication.jobUrl === '' ? null : formApplication.jobUrl;
        formApplication.notes = formApplication.notes === '' ? null : formApplication.notes;

        const errors = validateApplication(formApplication);

        setValidationErrors(errors);

        if (Object.keys(errors).length > 0) {
            return;
        }

        try {
            setIsSubmitting(true);
            await onSubmit(formApplication);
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
        <div>
            {submitError && <p>{submitError}</p>}
            <form onSubmit={handleSubmit} noValidate>
                <h2>{title}</h2>
                <div>
                    <label htmlFor="company">Company</label>
                    <input type="text" name="company" id="company" onChange={clearValidationError} defaultValue={application.company} />
                    {validationErrors.company && <span className="validation-error">{validationErrors.company}</span>}
                </div>
                <div>
                    <label htmlFor="position">Position</label>
                    <input type="text" name="position" id="position" required onChange={clearValidationError} defaultValue={application.position} />
                    {validationErrors.position && <span className="validation-error">{validationErrors.position}</span>}
                </div>
                <div>
                    <label htmlFor="salary">Salary</label>
                    <input type="number" name="salary" id="salary" onChange={clearValidationError} defaultValue={application.salary ?? ''} />
                    {validationErrors.salary && <span className="validation-error">{validationErrors.salary}</span>}
                </div>
                {showDateApplied && <div>
                    <label htmlFor="dateApplied">Date Applied</label>
                    <input type="date" name="dateApplied" id="dateApplied" defaultValue={application.dateApplied ?? ''} />
                </div>}
                <div>
                    <label htmlFor="status">Status</label>
                    <select name="status" id="status" required onChange={onStatusChange} defaultValue={application.status}>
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
                    <input type="url" name="jobUrl" id="jobUrl" onChange={clearValidationError} defaultValue={application.jobUrl ?? ''} />
                    {validationErrors.jobUrl && <span className="validation-error">{validationErrors.jobUrl}</span>}
                </div>
                <div>
                    <label htmlFor="notes">Notes</label>
                    <textarea name="notes" id="notes" placeholder="Notes" onChange={clearValidationError} defaultValue={application.notes ?? ''}></textarea>
                    {validationErrors.notes && <span className="validation-error">{validationErrors.notes}</span>}
                </div>
                <button type="submit" disabled={isSubmitting}>{submitText}</button>
            </form>
        </div>
    )
}