import axios from "axios";

const BASE_URL = "https://mocktest-backend-du9d.onrender.com/api/";

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});


api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); 

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});


export const login = (data) => {
  return api.post("user/admin/login", data);
};
export const fetchTest = ()=>{
    return api.get("mocktest/mocklist");
}

export const createTest = (data) => {
  return api.post("mocktest/create", data);
};

export const updateTest = (id, data) => {
  return api.put(`mocktest/update/${id}`, data);
};
export const deleteTest = (id) => {
  return api.delete(`mocktest/delete/${id}`);
};



export default api;
