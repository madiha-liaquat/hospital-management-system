import api from './api'
const patientService = {
  getAll:  ()          => api.get('/patients'),
  getById: (id)        => api.get(`/patients/${id}`),
  create:  (data)      => api.post('/patients', data),
  update:  (id, data)  => api.put(`/patients/${id}`, data),
  remove:  (id)        => api.delete(`/patients/${id}`),
}
export default patientService
