import {useNavigate, useOutletContext} from 'react-router'
import utils from '../../utils'

export default function NewApplication() {
    const {setApplications} = useOutletContext();
    const navigate = useNavigate();

    function handleSubmit(event) {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const newApplication = {
            id: crypto.randomUUID(),
            ...Object.fromEntries(formData.entries()),
        }
        newApplication.salary = utils.convertToNumber(newApplication.salary);
        newApplication.dateApplied = utils.convertToDate(newApplication.dateApplied);
        
        setApplications(prevApplications => [...prevApplications, newApplication]);
        navigate('/applications');
    }

    return (
        <form onSubmit={handleSubmit}>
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
            <div>
                <label htmlFor="dateApplied">Date Applied</label>
                <input type="date" name="dateApplied" id="dateApplied" />
            </div>
            <div>
                <label htmlFor="status">Status</label>
                <select name="status" id="status" required defaultValue="">
                    <option value="" disabled>Select Status</option>
                    <option value="applied">Applied</option>
                    <option value="saved">Saved</option>
                    <option value="interview">Interview</option>
                    <option value="offer">Offer</option>
                    <option value="rejected">Rejected</option>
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
            <button type="submit">Add Application</button>

        </form>
    )
}