import api from './api'
const pharmacyService = {
  getMedicines:    ()          => api.get('/pharmacy/medicines'),
  getMedicineById: (id)        => api.get(`/pharmacy/medicines/${id}`),
  createMedicine:  (data)      => api.post('/pharmacy/medicines', data),
  updateMedicine:  (id, data)  => api.put(`/pharmacy/medicines/${id}`, data),
  deleteMedicine:  (id)        => api.delete(`/pharmacy/medicines/${id}`),
  getSales:        ()          => api.get('/pharmacy/sales'),
  createSale:      (data)      => api.post('/pharmacy/sales', data),
}
export default pharmacyService
