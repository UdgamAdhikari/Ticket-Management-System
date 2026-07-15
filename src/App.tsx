import { Routes, Route, Navigate } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { RouteGuard } from "@/components/auth/RouteGuard";
import { DashboardPage } from "@/pages/DashboardPage";
import { TicketsPage } from "@/pages/TicketsPage";
import { TicketDetailPage } from "@/pages/TicketDetailPage";
import { OrganizationsPage } from "@/pages/OrganizationsPage";
import { StaffPage } from "@/pages/StaffPage";
import { AnalyticsPage } from "@/pages/AnalyticsPage";
import { PermissionsPage } from "@/pages/PermissionsPage";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />

        <Route
          path="tickets"
          element={
            <RouteGuard permission="ticket.view">
              <TicketsPage />
            </RouteGuard>
          }
        />
        <Route
          path="tickets/:id"
          element={
            <RouteGuard permission="ticket.view">
              <TicketDetailPage />
            </RouteGuard>
          }
        />

        <Route path="organizations" element={<OrganizationsPage />} />
        <Route path="staff" element={<StaffPage />} />

        <Route
          path="analytics"
          element={
            <RouteGuard permission="analytics.view">
              <AnalyticsPage />
            </RouteGuard>
          }
        />
        <Route
          path="permissions"
          element={
            <RouteGuard superAdminOnly>
              <PermissionsPage />
            </RouteGuard>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
