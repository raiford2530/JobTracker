import { useState } from 'react';
import {useNavigate, useOutletContext} from 'react-router'
import utils from '../../utils'

export default function NewApplication() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");
    const [showDateApplied, setShowDateApplied] = useState(false);
    const { addApplication } = useOutletContext();
    const navigate = useNavigate();

    async function handleSubmit(event) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const newApplication = {
            ...Object.fromEntries(formData.entries()),
        }

        newApplication.salary = utils.convertToNumber(newApplication.salary);
        newApplication.dateApplied = newApplication.dateApplied.trim() === '' ? null : newApplication.dateApplied;
        
        try{
            setSubmitError("");
            setIsSubmitting(true);
            await addApplication(newApplication);

            navigate('/applications');
        } catch(error){
            setSubmitError(error.message);
        } finally{
            setIsSubmitting(false);
        }       
    }

    function onStatusChange(event){
        const value = event.target.value;
        if(value !== 'Saved'){
            setShowDateApplied(true);
        }else{
            setShowDateApplied(false);
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            {submitError && <p>{submitError}</p>}
            <h2>New Application</h2>
            <div>
                <label htmlFor="company">Company</label>
                <input type="text" name="company" id="company" required />
            </div>
            <div>
                <label htmlFor="position">Position</label>
                <input type="text" name="position" id="position" required />
            </div>
            <div>
                <label htmlFor="salary">Salary</label>
                <input type="number" name="salary" id="salary" />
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
            </div>
            <div>
                <label htmlFor="jobUrl">Job URL</label>
                <input type="url" name="jobUrl" id="jobUrl" />
            </div>
            <div>
                <label htmlFor="notes">Notes</label>
                <textarea name="notes" id="notes" placeholder="Notes"></textarea>
            </div>
            <button type="submit" disabled={isSubmitting}>Add Application</button>

        </form>
    )
}