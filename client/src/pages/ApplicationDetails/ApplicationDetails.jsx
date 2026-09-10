import { useParams } from "react-router"

export default function ApplicationDetails(){

    const {applicationId} = useParams();

    return (
        <>
            <h1>Application ID: {applicationId}</h1>
        </>
    )
}