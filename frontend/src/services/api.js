import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api" });

export const createLead = (lead) => API.post("/leads", lead);
export const getLeads = () => API.get("/leads");