import api from './api'
const settingsService = {
  get:                  ()          => api.get('/settings'),
  update:               (data)      => api.put('/settings', data),

  getDepartments:       ()          => api.get('/settings/departments'),
  createDepartment:     (data)      => api.post('/settings/departments', data),
  updateDepartment:     (id, data)  => api.put(`/settings/departments/${id}`, data),
  removeDepartment:     (id)        => api.delete(`/settings/departments/${id}`),

  getRoles:             ()          => api.get('/settings/roles'),
  updateRole:           (id, data)  => api.put(`/settings/roles/${id}`, data),
}
export default settingsService
