import axios from 'axios';

const API_URL = '/api/expenses'; // relative -- Nginx forwards this to the backend container

export const getExpenses = () => axios.get(API_URL);
export const createExpense = (data) => axios.post(API_URL, data);
export const updateExpense = (id, data) => axios.put(`${API_URL}/${id}`, data);
export const deleteExpense = (id) => axios.delete(`${API_URL}/${id}`);