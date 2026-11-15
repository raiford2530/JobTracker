export function validateApplication(application){
    let errors = {};

    function isValidUrl(value){
        try{
            const url = new URL(value);

            return url.protocol === "http:" || url.protocol === "https:";
        }catch{
            return false;
        }
    }

    if(application.company == null || application.company.trim() == ''){
        errors.company = "Company is required";
    }

    if(application.company != null && application.company.length > 150){
        errors.company = "Company cannot exceed 150 characters."
    }

    if(application.position == null || application.position.trim() == ''){
        errors.position = "Position is required.";
    }

    if(application.position != null && application.position.length > 200){
        errors.position = "Position cannot exceeed 200 characters.";
    }    

    if(application.salary != null && application.salary < 0){
        errors.salary = "Salary cannot be negative.";
    }

    if(application.jobUrl != null){
        if(application.jobUrl.length > 2000){
            errors.jobUrl = "Job Url cannot exceed 2000 characters.";

        } else if(!isValidUrl(application.jobUrl)){
            errors.jobUrl = "Job URL must be a valid http or https URL."
        }
    }

    if(application.notes != null && application.notes.length > 4000){
        errors.notes = "Notes cannot exceed 4000 characters.";
    }

    if(application.status == null || application.status.trim() === ''){
        errors.status = "An application status must be selected."
    }

    return errors;
}