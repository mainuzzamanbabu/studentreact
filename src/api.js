import axios from 'axios';

// Create an axios instance with the base URL of our Django API
const API = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
});

// ===== Student API Functions =====

// Get all students from the server
export function getStudents() {
  return API.get('/students-fbv/');
}

// Create a new student
export function createStudent(data) {
  return API.post('/students-fbv/', data);
}

// Update an existing student by ID
export function updateStudent(id, data) {
  return API.put('/students-fbv/' + id + '/', data);
}

// Delete a student by ID
export function deleteStudent(id) {
  return API.delete('/students-fbv/' + id + '/');
}
