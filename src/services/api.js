import axios from "axios";

const BASE_URL = "http://localhost:3000";


export const registerUser = (user) => axios.post(`${BASE_URL}/users`, user);

export const loginUser = async (email, password) => {
  const res = await axios.get(`${BASE_URL}/users?email=${email}&password=${password}`);
  return res.data;
};


export const getMoods = () => axios.get(`${BASE_URL}/moods`);

export const addMood = (mood) => axios.post(`${BASE_URL}/moods`, mood);

export const deleteMood = (id) => axios.delete(`${BASE_URL}/moods/${id}`);

export const updateMood = (id, mood) => axios.put(`${BASE_URL}/moods/${id}`, mood);
