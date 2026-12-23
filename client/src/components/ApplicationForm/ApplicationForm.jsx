import { useState } from "react";
import { validateApplication } from '../../validator';
import utils from '../../utils.js'
import styles from './ApplicationForm.module.css'
import { Link } from 'react-router'
import ErrorAlert from "../ErrorAlert/ErrorAlert.jsx";

export default function ApplicationForm({ application, title, submitText, onSubmit, prevLocation }) {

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
            if (error.validationErrors) {
                setValidationErrors(error.validationErrors);
            } else {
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
        <div className={styles.formContainer}>
            {submitError && 
            <ErrorAlert
                title="Unable to save application"
                message={submitError}
                onDismiss={() => setSubmitError('')} />}
            <form onSubmit={handleSubmit} noValidate className={styles.form}>
                <h2>{title}</h2>
                <div className={styles.formGrid}>
                    <div className={`${styles.formGroup}`}>
                        <label htmlFor="company">Company</label>
                        <input
                            type="text"
                            name="company" 
                            id="company" 
                            onChange={clearValidationError} 
                            defaultValue={application.company} 
                            className={`${styles.control} ${validationErrors.company ? styles.invalidControl : ''}`} />
                        {validationErrors.company && <span className={styles.validationError}>{validationErrors.company}</span>}
                    </div>
                    <div className={`${styles.formGroup}`}>
                        <label htmlFor="position">Position</label>
                        <input 
                            type="text" 
                            name="position" 
                            id="position" 
                            required 
                            onChange={clearValidationError} 
                            defaultValue={application.position} 
                            className={`${styles.control} ${validationErrors.position ? styles.invalidControl : ''}`} 
                        />
                        {validationErrors.position && <span className={styles.validationError}>{validationErrors.position}</span>}
                    </div>
                    <div className={styles.formGroup}>
                        <label htmlFor="salary">Salary</label>
                        <input 
                            type="number" 
                            name="salary" 
                            id="salary" 
                            onChange={clearValidationError} 
                            defaultValue={application.salary ?? ''} 
                            className={`${styles.control} ${validationErrors.salary ? styles.invalidControl : ''}`} 
                        />
                        {validationErrors.salary && <span className={styles.validationError}>{validationErrors.salary}</span>}
                    </div>
                    <div className={styles.formGroup}>
                        <label htmlFor="status">Status</label>
                        <select 
                            name="status" 
                            id="status" 
                            required 
                            onChange={onStatusChange} 
                            defaultValue={application.status} 
                            className={`${styles.control} ${validationErrors.status ? styles.invalidControl : ''}`}
                        >
                            <option value="" disabled>Select Status</option>
                            <option value="Applied">Applied</option>
                            <option value="Saved">Saved</option>
                            <option value="Interview">Interview</option>
                            <option value="Offer">Offer</option>
                            <option value="Rejected">Rejected</option>
                        </select>
                        {validationErrors.status && <span className={styles.validationError}>{validationErrors.status}</span>}
                    </div>
                    {showDateApplied && <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                        <label htmlFor="dateApplied">Date Applied</label>
                        <input 
                            type="date" 
                            name="dateApplied" 
                            id="dateApplied" 
                            defaultValue={application.dateApplied ?? ''} 
                            className={styles.control} 
                        />
                    </div>}
                    <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                        <label htmlFor="jobUrl">Job URL</label>
                        <input 
                            type="url" 
                            name="jobUrl" 
                            id="jobUrl" 
                            onChange={clearValidationError} 
                            defaultValue={application.jobUrl ?? ''} 
                            className={`${styles.control} ${validationErrors.jobUrl ? styles.invalidControl : ''}`} 
                        />
                        {validationErrors.jobUrl && <span className={styles.validationError}>{validationErrors.jobUrl}</span>}
                    </div>
                    <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                        <label htmlFor="notes">Notes</label>
                        <textarea 
                            name="notes" 
                            id="notes" 
                            placeholder="Notes" 
                            onChange={clearValidationError} 
                            defaultValue={application.notes ?? ''} 
                            className={`${styles.control} ${validationErrors.notes ? styles.invalidControl : ''}`}>
                        </textarea>
                        {validationErrors.notes && <span className={styles.validationError}>{validationErrors.notes}</span>}
                    </div>
                </div>

                <div className={styles.formButtons}>
                    <Link to={prevLocation} className="btn secondary" type="button" >Cancel</Link>
                    <button className="btn primary" type="submit" disabled={isSubmitting}>{submitText}</button>
                </div>
            </form>
        </div>
    )
}