import { Navigate, Route, Routes } from "react-router-dom";

import Layout from "../components/Layout.jsx";
import { LoadingState } from "../components/LoadingState.jsx";
import { useAuth } from "../contexts/AuthContext.jsx";
import Dashboard from "../pages/Dashboard.jsx";
import Login from "../pages/Login.jsx";
import NewTicket from "../pages/NewTicket.jsx";
import NewUser from "../pages/NewUser.jsx";
import TicketDetails from "../pages/TicketDetails.jsx";
import Tickets from "../pages/Tickets.jsx";

function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoadingSession } = useAuth();

  if (isLoadingSession) {
    return <div className="p-6"><LoadingState label="Verificando sessao..." /></div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function AdminRoute({ children }) {
  const { user } = useAuth();

  if (user?.role !== "ADMIN") {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="tickets" element={<Tickets />} />
        <Route path="tickets/new" element={<NewTicket />} />
        <Route path="tickets/:ticketId" element={<TicketDetails />} />
        <Route
          path="users/new"
          element={
            <AdminRoute>
              <NewUser />
            </AdminRoute>
          }
        />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
