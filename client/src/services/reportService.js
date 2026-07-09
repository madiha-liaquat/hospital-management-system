import api from './api'
const reportService = {
  getPatientReport:     (params) => api.get('/reports/patients',     { params }),
  getRevenueReport:     (params) => api.get('/reports/revenue',      { params }),
  getDoctorReport:      (params) => api.get('/reports/doctors',      { params }),
  getAppointmentReport: (params) => api.get('/reports/appointments', { params }),
  getPharmacyReport:    (params) => api.get('/reports/pharmacy',     { params }),
}
export default reportService
