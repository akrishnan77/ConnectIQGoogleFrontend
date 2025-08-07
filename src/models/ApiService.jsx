import axios from 'axios';

// Fetch Google Tasks from backend
export const getGoogleTasks = async () => {
    try {
        const response = await apiClient.get('/tasks');
        return response.data.tasks || [];
    } catch (error) {
        console.error('Error getGoogleTasks:', error);
        throw error;
    }
};

// Fetch Google Calendar events from backend
export const getCalendarEvents = async () => {
    try {
        const response = await apiClient.get('/calendar/events');
        return response.data.events || [];
    } catch (error) {
        console.error('Error getCalendarEvents:', error);
        throw error;
    }
};

// Use Google FastAPI backend endpoint from environment
const BASE_URL = process.env.REACT_APP_GOOGLE_API_ENDPOINT || 'http://localhost:8000';

const apiClient = axios.create({
    baseURL: BASE_URL,
    timeout: 25000,
    headers: {
        'Content-Type': 'application/json',
    },
});






