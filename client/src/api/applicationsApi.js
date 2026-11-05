export const api = {
    async getApplications() {

        const response = await fetch("/api/applications");

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        return response.json();
    },
    async createApplication(application){
        const response = await fetch("/api/applications", {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(application)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        return response.json();
    },
    async deleteApplication(id){
        const response = await fetch(`/api/applications/${id}`, {
            method: 'DELETE'
        });

        if(!response.ok){
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
    }
}