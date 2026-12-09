
import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/api/students`;

const api = axios.create({
    baseURL: API_URL,
    withCredentials: true
});

// GET - Get all students
export const getStudents = async () => {
    const response = await api.get("/");
    return response.data;
};

// POST - Add student
export const addStudent = async (student) => {
    const response = await api.post("/", student);
    return response.data;
};

// PUT - Update student
export const updateStudent = async (id, student) => {
    const response = await api.put(`/${id}`, student);
    return response.data;
};

// DELETE - Delete student
export const deleteStudent = async (id) => {
    const response = await api.delete(`/${id}`);
    return response.data;
};

// REGISTER student
export const registerStudent = async (student) => {
    const response = await api.post("/register", student);
    return response.data;
};

// LOGIN student
export const loginStudent = async (student) => {
    const response = await api.post("/login", student);
    return response.data;
};

// GET student profile
export const getProfile = async () => {
    const response = await api.get("/profile");
    return response.data;
};
// Ai
export const sendAIMessage = async (message) => {
  const response = await api.post("/ai/ask", { message });
  return response.data;
};
