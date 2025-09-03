import axios from "axios";

const BASE = (process.env.REACT_APP_BACKEND_URL || "") + "/api";

export const api = {
  // profile
  async getProfile() {
    const { data } = await axios.get(`${BASE}/profile`);
    return data;
  },
  async updateProfile(payload) {
    const { data } = await axios.put(`${BASE}/profile`, payload);
    return data;
  },
  // projects
  async listProjects() {
    const { data } = await axios.get(`${BASE}/projects`);
    return data;
  },
  async createProject(payload) {
    const { data } = await axios.post(`${BASE}/projects`, payload);
    return data;
  },
  async updateProject(id, payload) {
    const { data } = await axios.put(`${BASE}/projects/${id}`, payload);
    return data;
  },
  async deleteProject(id) {
    await axios.delete(`${BASE}/projects/${id}`);
    return true;
  },
  // skills
  async listSkills() {
    const { data } = await axios.get(`${BASE}/skills`);
    return data;
  },
  // experience
  async listExperience() {
    const { data } = await axios.get(`${BASE}/experience`);
    return data;
  },
  // messages
  async sendMessage(payload) {
    const { data } = await axios.post(`${BASE}/messages`, payload);
    return data;
  },
  // AI
  async aiSummarizeProject(payload) {
    const { data } = await axios.post(`${BASE}/ai/summarize_project`, payload);
    return data;
  },
  async aiChat(payload) {
    const { data } = await axios.post(`${BASE}/ai/chat`, payload);
    return data;
  },
  async aiReplyContact(payload) {
    const { data } = await axios.post(`${BASE}/ai/reply_contact`, payload);
    return data;
  },
};