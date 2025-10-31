import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import BookingsList from "./pages/admin/BookingsList";
import StaffList from "./pages/admin/StaffList";
import AddStaff from "./pages/admin/AddStaff";
import ServicesList from "./pages/admin/ServicesList";
import AddService from "./pages/admin/AddService";
import AdminDashboard from "./pages/dashboards/AdminDashboard";
import CustomersList from "./pages/admin/CustomersList";
import ReportsDashboard from "./pages/admin/ReportsDashboard";

import StaffDashboard from "./pages/dashboards/StaffDashboard";
import CustomerDashboard from "./pages/dashboards/CustomerDashboard";
import SettingsPage from "./pages/admin/SettingsPage";
import MyBookings from "./pages/staff/MyBookingss";
import Availability from "./pages/staff/Availability";
import StaffNotifications from "./pages/staff/Notifications";
import StaffSettings from "./pages/staff/Settings";

import CustomerSettings from "./pages/customer/Settings";
import BookAppointment from "./pages/customer/BookAppointment";
import Feedback from "./pages/customer/Feedback";
import CustomerNotifications from "./pages/customer/Notifications";
import CustomerBookings from "./pages/customer/MyBookings";
import StaffCalendar from "./pages/staff/StaffCalendar";
import StaffAvailability from "./pages/staff/StaffAvailability";
import CalendarView from "./pages/admin/CalendarView";
import SyncSettings from "./pages/admin/SyncSettings";
import AppointmentOverview from "./pages/admin/AppointmentOverview";
import PaymentSuccess from "./pages/customer/PaymentSuccess";
import RefundCancellation from "./pages/admin/RefundCancellation";
import PaymentPage from "./pages/customer/PaymentPage";

import PaymentFailure from "./pages/customer/PaymentFailure";
import InvoicePage from "./pages/customer/InvoicePage";

import NotificationsModule from "./pages/admin/NotificationsModule"
import ReportPeriodPage from "./pages/admin/ReportPeriodPage";
import ExportReport from "./pages/admin/ExportReport";
import UserRoles from "./pages/admin/security/UserRoles";
import AccessControl from "./pages/admin/security/AccessControl";
import AuditLog from "./pages/admin/security/AuditLog";
import BookingConfirmation from "./pages/customer/BookingConfirmation";
import RescheduleCancel from "./pages/customer/RescheduleCancel";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/staff/dashboard" element={<StaffDashboard />} />
        
        <Route path="/signup" element={<Signup />} />
<Route path="/forgot-password" element={<ForgotPassword />} />
<Route path="/admin/bookings" element={<BookingsList />} />
<Route path="/admin/staff" element={<StaffList />} />
<Route path="/admin/staff/add" element={<AddStaff />} />

<Route path="/admin/services" element={<ServicesList />} />
<Route path="/admin/services/add" element={<AddService />} />
 <Route path="/admin/customers" element={<CustomersList />} />
  <Route path="/admin/reports" element={<ReportsDashboard />} />
  <Route path="/admin/settings" element={<SettingsPage />} />
  <Route path="/staff/bookings" element={<MyBookings />} />
        <Route path="/staff/availability" element={<Availability />} />
        <Route path="/staff/notifications" element={<StaffNotifications />} />
        <Route path="/staff/settings" element={<StaffSettings />} />

<Route path="/customer/dashboard" element={<CustomerDashboard />} />
<Route path="/customer/book" element={<BookAppointment />} />
<Route path="/customer/mybookings" element={<CustomerBookings />} />
<Route path="/customer/feedback" element={<Feedback />} />
<Route path="/customer/notifications" element={<CustomerNotifications />} />
<Route path="/customer/settings" element={<CustomerSettings />} />

<Route path="/admin/staff/calendar" element={<StaffCalendar />} />
<Route path="/admin/staff/availability" element={<StaffAvailability />} />
<Route path="/admin/calendar" element={<CalendarView />} />
<Route path="/admin/calendar/sync" element={<SyncSettings />} />
<Route path="/admin/calendar/overview" element={<AppointmentOverview />} />
<Route path="/customer/payment" element={<PaymentPage />} />
<Route path="/customer/payment-success" element={<PaymentSuccess />} />
<Route path="/customer/payment-failure" element={<PaymentFailure />} />

<Route path="/admin/refund-cancellation" element={<RefundCancellation />} />
<Route path="/customer/invoice" element={<InvoicePage />} />

<Route path="/admin/notifications" element={<NotificationsModule />} />
<Route path="/admin/reports/period" element={<ReportPeriodPage />} />
<Route path="/admin/reports/export" element={<ExportReport />} />
<Route path="/admin/security/roles" element={<UserRoles />} />
<Route path="/admin/security/access" element={<AccessControl />} />
<Route path="/admin/security/audit" element={<AuditLog />} />
<Route path="/customer/booking-confirmation" element={<BookingConfirmation />} />
<Route path="/customer/reschedule" element={<RescheduleCancel />} />

      </Routes>
    </Router>
  );
}
export default App;
