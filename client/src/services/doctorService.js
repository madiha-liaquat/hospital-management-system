import api from './api'
const doctorService = {
  getAll:  ()          => api.get('/doctors'),
  getById: (id)        => api.get(`/doctors/${id}`),
  create:  (data)      => api.post('/doctors', data),
  update:  (id, data)  => api.put(`/doctors/${id}`, data),
  remove:  (id)        => api.delete(`/doctors/${id}`),
}
export default doctorService
