import axios from "axios";

const api = axios.create({
    baseURL : "http://127.0.0.1:8000/api/",
});

// GET DATA
export  const getTask = () =>  {
    return api.get("tasks/");
};

// CREATE
export const createTask  = (data) => {
    return api.post("tasks/",data);
};

// UPDATE ENTIRE DATA
export const updateTask = (id,data) => {
    return  api.put(`tasks/${id}/`,data);
};

// UPDATE SELETED DATA
export  const patchTask = (id,data)  =>  {
    return api.patch(`tasks/${id}/`,data);
};

// DELETE DATA
export const deleteTask = (id) => {
    return api.delete(`tasks/${id}/`);
};

export default api;