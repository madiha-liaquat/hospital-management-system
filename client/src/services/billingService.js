import api from './api'
const billingService = {
  getAll:  ()          => api.get('/billing'),
  getById: (id)        => api.get(`/billing/${id}`),
  create:  (data)      => api.post('/billing', data),
  update:  (id, data)  => api.put(`/billing/${id}`, data),
  remove:  (id)        => api.delete(`/billing/${id}`),
}
export default billingService
