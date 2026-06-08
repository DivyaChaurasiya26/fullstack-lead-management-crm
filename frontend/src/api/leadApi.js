import axios from "axios";

const API_URL = "https://fullstack-lead-management-crm.onrender.com/api/leads";

export const getLeads = () =>
  axios.get(API_URL);

export const createLead = (data) =>
  axios.post(API_URL, data);

export const updateLead = (id, data) =>
  axios.put(`${API_URL}/${id}`, data);

export const deleteLead = (id) =>
  axios.delete(`${API_URL}/${id}`);

export const searchLeads = (keyword) =>
  axios.get(
    `${API_URL}/search?keyword=${keyword}`
  );