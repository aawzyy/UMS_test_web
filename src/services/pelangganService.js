import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api/v1/pelanggan';

const getAll = () => {
    return axios.get(API_URL);
};

const getById = (id) => {
    return axios.get(`${API_URL}/${id}`);
};

const create = (data) => {
    return axios.post(API_URL, data);
};

const update = (id, data) => {
    return axios.put(`${API_URL}/${id}`, data);
};

const remove = (id) => {
    return axios.delete(`${API_URL}/${id}`);
};

export default {
    getAll,
    getById,
    create,
    update,
    remove
};