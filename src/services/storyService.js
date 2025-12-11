import axios from "axios";

const API_URL = "http://localhost:8081/api/stories";

export const createStory = (story) => axios.post(API_URL, story);
export const getAllStories = () => axios.get(API_URL);
export const getStoryById = (id) => axios.get(`${API_URL}/${id}`);
export const updateStory = (id, story) => axios.put(`${API_URL}/${id}`, story);
export const deleteStory = (id) => axios.delete(`${API_URL}/${id}`);
