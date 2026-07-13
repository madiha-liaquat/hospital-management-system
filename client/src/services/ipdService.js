import api from './api'
const ipdService = {
  getAll:   ()          => api.get('/ipd'),
  getById:  (id)        => api.get(`/ipd/${id}`),
  create:   (data)      => api.post('/ipd', data),
  update:   (id, data)  => api.put(`/ipd/${id}`, data),
  remove:   (id)        => api.delete(`/ipd/${id}`),
  getWards: ()          => api.get('/ipd/wards'),
}
export default ipdService
