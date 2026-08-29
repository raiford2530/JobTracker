export default function ApplicationCard({ application }) {
        return (
        <div>
            <h2>{application.company}</h2>
            <p>{application.position}</p>
            <p>Status: {application.status}</p>
        </div>
        )
    }