import api from './api'
const opdService = {
  getAll:  ()          => api.get('/opd'),
  getById: (id)        => api.get(`/opd/${id}`),
  create:  (data)      => api.post('/opd', data),
  update:  (id, data)  => api.put(`/opd/${id}`, data),
  remove:  (id)        => api.delete(`/opd/${id}`),
}
export default opdService
