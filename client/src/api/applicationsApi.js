export const api = {
    async getApplications() {

        const response = await fetch("/api/applications");

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        return await response.json();
    }
}