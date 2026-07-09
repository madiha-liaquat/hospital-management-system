import api from './api'
const labService = {
  getAll:  ()          => api.get('/lab-tests'),
  getById: (id)        => api.get(`/lab-tests/${id}`),
  create:  (data)      => api.post('/lab-tests', data),
  update:  (id, data)  => api.put(`/lab-tests/${id}`, data),
  remove:  (id)        => api.delete(`/lab-tests/${id}`),
}
export default labService
