const apiUrl = import.meta.env.VITE_API_URL

export const api = {
    async getApplications() {

        const response = await fetch(`${apiUrl}/applications`);

        if (!response.ok) {
            await handleErrorResponse(response);
        }

        return response.json();
    },
    async getApplicationById(id) {

        const response = await fetch(`${apiUrl}/applications/${id}`);

        if(response.status === 404){
            return null;
        }

        if (!response.ok) {
            await handleErrorResponse(response);
        }

        return response.json();
    },
    async createApplication(application) {
        const response = await fetch(`${apiUrl}/applications`, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(application)
        });

        if (!response.ok) {
            await handleErrorResponse(response);
        }

        return response.json();
    },
    async deleteApplication(id) {
        const response = await fetch(`${apiUrl}/applications/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            await handleErrorResponse(response);
        }
    },
    async updateApplication(id, request) {
        const response = await fetch(`${apiUrl}/applications/${id}`, {
            method: 'PUT',
            headers: {
                "Content-Type": 'application/json'
            },
            body: JSON.stringify(request)
        });

        if (!response.ok) {
            await handleErrorResponse(response);
        }

        return response.json();
    },
    async getDashboard(){
        const response = await fetch(`${apiUrl}/dashboard`);

        if(!response.ok){
            await handleErrorResponse(response);
        }

        return response.json();
    }
}

class ApiError extends Error {
    constructor(message, status, validationErrors = null) {
        super(message);
        this.name = "ApiError";
        this.status = status;
        this.validationErrors = validationErrors;
    }
}

async function handleErrorResponse(response) {
    let problemDetails = null;

    try {
        problemDetails = await response.json();
    } catch(error) {
        console.log(error);
        throw new Error('An unexpected error occured.');
    }

    if (response.status === 400 && problemDetails?.errors) {
        const validationErrors = {};

        for (const [field, messages] of Object.entries(problemDetails.errors)) {
            const frontendField =
                field.charAt(0).toLowerCase() + field.slice(1);

            validationErrors[frontendField] = messages[0];
        }

        throw new ApiError(
            problemDetails.title ?? "Validation failed.",
            response.status,
            validationErrors
        );
    }

    throw new ApiError(
        problemDetails?.title ?? "An unexpected error occurred.",
        response.status
    );
}