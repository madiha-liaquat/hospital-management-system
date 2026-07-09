import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import PrivateRoute from './PrivateRoute'

// Auth pages
import Login from '../pages/auth/Login'
import ForgotPassword from '../pages/auth/ForgotPassword'

// Dashboard
import Dashboard from '../pages/dashboard/Dashboard'

// Patients
import PatientList from '../pages/patients/PatientList'
import PatientForm from '../pages/patients/PatientForm'
import PatientDetails from '../pages/patients/PatientDetails'

// Doctors
import DoctorList from '../pages/doctors/DoctorList'
import DoctorForm from '../pages/doctors/DoctorForm'
import DoctorDetails from '../pages/doctors/DoctorDetails'

// Appointments
import AppointmentList from '../pages/appointments/AppointmentList'
import AppointmentCalendar from '../pages/appointments/AppointmentCalendar'
import AppointmentForm from '../pages/appointments/AppointmentForm'

// OPD
import OPDList from '../pages/opd/OPDList'
import OPDConsultationForm from '../pages/opd/OPDConsultationForm'
import OPDPrescriptionView from '../pages/opd/OPDPrescriptionView'

// IPD
import IPDList from '../pages/ipd/IPDList'
import IPDAdmissionForm from '../pages/ipd/IPDAdmissionForm'
import BedManagement from '../pages/ipd/BedManagement'
import IPDDischargeForm from '../pages/ipd/IPDDischargeForm'

// Pharmacy
import MedicineInventory from '../pages/pharmacy/MedicineInventory'
import MedicineForm from '../pages/pharmacy/MedicineForm'
import MedicineSalesForm from '../pages/pharmacy/MedicineSalesForm'

// Laboratory
import LabTestList from '../pages/laboratory/LabTestList'
import LabTestOrderForm from '../pages/laboratory/LabTestOrderForm'
import LabResultEntryForm from '../pages/laboratory/LabResultEntryForm'

// Billing
import BillingList from '../pages/billing/BillingList'
import InvoiceForm from '../pages/billing/InvoiceForm'
import InvoiceView from '../pages/billing/InvoiceView'

// Reports
import ReportsDashboard from '../pages/reports/ReportsDashboard'

// Settings
import GeneralSettings from '../pages/settings/GeneralSettings'
import DepartmentManagement from '../pages/settings/DepartmentManagement'
import UserRoleManagement from '../pages/settings/UserRoleManagement'

function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Protected routes */}
      <Route element={<PrivateRoute />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Patients */}
        <Route path="/patients" element={<PatientList />} />
        <Route path="/patients/new" element={<PatientForm />} />
        <Route path="/patients/:id/edit" element={<PatientForm />} />
        <Route path="/patients/:id" element={<PatientDetails />} />

        {/* Doctors */}
        <Route path="/doctors" element={<DoctorList />} />
        <Route path="/doctors/new" element={<DoctorForm />} />
        <Route path="/doctors/:id/edit" element={<DoctorForm />} />
        <Route path="/doctors/:id" element={<DoctorDetails />} />

        {/* Appointments */}
        <Route path="/appointments" element={<AppointmentList />} />
        <Route path="/appointments/calendar" element={<AppointmentCalendar />} />
        <Route path="/appointments/new" element={<AppointmentForm />} />
        <Route path="/appointments/:id/edit" element={<AppointmentForm />} />

        {/* OPD */}
        <Route path="/opd" element={<OPDList />} />
        <Route path="/opd/new" element={<OPDConsultationForm />} />
        <Route path="/opd/:id/edit" element={<OPDConsultationForm />} />
        <Route path="/opd/:id/prescription" element={<OPDPrescriptionView />} />

        {/* IPD */}
        <Route path="/ipd" element={<IPDList />} />
        <Route path="/ipd/admit" element={<IPDAdmissionForm />} />
        <Route path="/ipd/beds" element={<BedManagement />} />
        <Route path="/ipd/:id/discharge" element={<IPDDischargeForm />} />

        {/* Pharmacy */}
        <Route path="/pharmacy/medicines" element={<MedicineInventory />} />
        <Route path="/pharmacy/medicines/new" element={<MedicineForm />} />
        <Route path="/pharmacy/medicines/:id/edit" element={<MedicineForm />} />
        <Route path="/pharmacy/sales" element={<MedicineSalesForm />} />

        {/* Laboratory */}
        <Route path="/lab" element={<LabTestList />} />
        <Route path="/lab/order" element={<LabTestOrderForm />} />
        <Route path="/lab/:id/result" element={<LabResultEntryForm />} />

        {/* Billing */}
        <Route path="/billing" element={<BillingList />} />
        <Route path="/billing/new" element={<InvoiceForm />} />
        <Route path="/billing/:id" element={<InvoiceView />} />

        {/* Reports */}
        <Route path="/reports" element={<ReportsDashboard />} />

        {/* Settings */}
        <Route path="/settings" element={<GeneralSettings />} />
        <Route path="/settings/departments" element={<DepartmentManagement />} />
        <Route path="/settings/roles" element={<UserRoleManagement />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default AppRoutes
