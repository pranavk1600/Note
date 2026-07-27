import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { AvailableEventsPage } from './pages/events/AvailableEventsPage';
import { EventRegisterPage } from './pages/events/EventRegisterPage';
import { AdminLayout } from './layouts/AdminLayout';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { OrganizerRequestsPage } from './pages/OrganizerRequestsPage';
import { ApprovedOrganizersPage } from './pages/ApprovedOrganizersPage';
import { RejectedOrganizersPage } from './pages/RejectedOrganizersPage';
import { ReportsPage } from './pages/ReportsPage';
import { OrganizerLayout } from './layouts/OrganizerLayout';
import { OrganizerDashboardPage } from './pages/OrganizerDashboardPage';
import { OrganizerApprovedPage } from './pages/OrganizerApprovedPage';
import { OrganizerRegistrationPage } from './pages/OrganizerRegistrationPage';

// Hidden System Admin Pages
import { SystemAdminLoginPage } from './pages/admin/SystemAdminLoginPage';
import { SystemAdminForgotPasswordPage } from './pages/admin/SystemAdminForgotPasswordPage';
import { SystemAdminResetPasswordPage } from './pages/admin/SystemAdminResetPasswordPage';

// Protected Route Component
import { ProtectedRoute } from './components/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* Public Bull Owner Registration Flow Routing */}
        <Route path="/events" element={<AvailableEventsPage />} />
        <Route path="/events/:id/register" element={<EventRegisterPage />} />

        {/* Public Organizer Registration */}
        <Route path="/organizer/register" element={<OrganizerRegistrationPage />} />

        {/* System Admin Auth (Unprotected) */}
        <Route path="/system/admin/login" element={<SystemAdminLoginPage />} />
        <Route path="/system/admin/forgot-password" element={<SystemAdminForgotPasswordPage />} />
        <Route path="/system/admin/reset-password" element={<SystemAdminResetPasswordPage />} />

        {/* System Admin Dashboard (Protected via ProtectedRoute) */}
        <Route 
          path="/system/admin" 
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/system/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboardPage />} />
          <Route path="organizer-requests" element={<OrganizerRequestsPage />} />
          <Route path="approved-organizers" element={<ApprovedOrganizersPage />} />
          <Route path="rejected-organizers" element={<RejectedOrganizersPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="settings" element={<AdminDashboardPage />} />
        </Route>

        {/* Organizer Dashboard Routing */}
        <Route path="/organizer" element={<OrganizerLayout />}>
          <Route index element={<Navigate to="/organizer/dashboard" replace />} />
          <Route path="dashboard" element={<OrganizerDashboardPage />} />
          <Route path="approved" element={<OrganizerApprovedPage />} />
        </Route>

        {/* Fallback redirect to Landing */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
