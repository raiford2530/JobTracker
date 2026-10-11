import {useNavigate, useParams, useOutletContext} from 'react-router'
import utils from '../../utils'

export default function EditApplication() {
    const { applicationId } = useParams();
    const { applications, updateApplication } = useOutletContext();
    const navigate = useNavigate();
    
    const application = applications.find(app => String(app.id) === applicationId);

    if(!application){
        return <p>Application not found.</p>
    }

    function handleSubmit(event) {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const formValues = Object.fromEntries(formData);
        const updatedApplication = {
            ...application,
            ...formValues,
            salary: utils.convertToNumber(updatedApplication.salary),
            dateApplied: utils.convertToDate(updatedApplication.dateApplied)
        }
        
        updateApplication(updatedApplication);

        navigate('/applications');
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>Edit {application.company}</h2>
            <div>
                <label htmlFor="company">Company</label>
                <input type="text" name="company" id="company" required defaultValue={application.company}/>
            </div>
            <div>
                <label htmlFor="position">Position</label>
                <input type="text" name="position" id="position" required defaultValue={application.position}/>
            </div>
            <div>
                <label htmlFor="salary">Salary</label>
                <input type="number" name="salary" id="salary" defaultValue={application.salary}/>
            </div>
            <div>
                <label htmlFor="dateApplied">Date Applied</label>
                <input type="date" name="dateApplied" id="dateApplied" defaultValue={utils.convertDateToString(application.dateApplied)}/>
            </div>
            <div>
                <label htmlFor="status">Status</label>
                <select name="status" id="status" required defaultValue={application.status}>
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
                <input type="url" name="jobUrl" id="jobUrl" defaultValue={application.jobUrl}/>
            </div>
            <div>
                <label htmlFor="notes">Notes</label>
                <textarea name="notes" id="notes" placeholder="Notes" defaultValue={application.notes}></textarea>
            </div>
            <button type="submit">Save Application</button>

        </form>
    )
}