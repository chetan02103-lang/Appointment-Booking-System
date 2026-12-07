import { Route, Routes } from "react-router-dom";
import { AppLayout } from "./components/AppLayout";
import { PageTransition } from "./components/PageTransition";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { AppointmentDetailsPage } from "./pages/AppointmentDetailsPage";
import { BookAppointmentPage } from "./pages/BookAppointmentPage";
import { DashboardPage } from "./pages/DashboardPage";
import { LandingPage } from "./pages/LandingPage";
import { LoginPage } from "./pages/LoginPage";
import { MyAppointmentsPage } from "./pages/MyAppointmentsPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProfilePage } from "./pages/ProfilePage";
import { RegisterPage } from "./pages/RegisterPage";

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <PageTransition>
            <LandingPage />
          </PageTransition>
        }
      />
      <Route
        path="/login"
        element={
          <PageTransition>
            <LoginPage />
          </PageTransition>
        }
      />
      <Route
        path="/register"
        element={
          <PageTransition>
            <RegisterPage />
          </PageTransition>
        }
      />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/book" element={<BookAppointmentPage />} />
          <Route path="/appointments" element={<MyAppointmentsPage />} />
          <Route
            path="/appointments/:id"
            element={<AppointmentDetailsPage />}
          />
          <Route
            path="/appointments/:id/edit"
            element={<BookAppointmentPage />}
          />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
      </Route>
      <Route
        path="*"
        element={
          <PageTransition>
            <NotFoundPage />
          </PageTransition>
        }
      />
    </Routes>
  );
}
