import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Courses from "./pages/Courses";
import Attendance from "./pages/Attendance";
import Grades from "./pages/Grades";
import Messages from "./pages/Messages";
import CalendarPage from "./pages/Calendar";
import Payments from "./pages/Payments";
import Announcements from "./pages/Announcements";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";
import AuthLayout from "./components/AuthLayout";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/dashboard"
        element={
          <AuthLayout>
            <Dashboard />
          </AuthLayout>
        }
      />
      <Route
        path="/profile"
        element={
          <AuthLayout>
            <Profile />
          </AuthLayout>
        }
      />
      <Route
        path="/courses"
        element={
          <AuthLayout>
            <Courses />
          </AuthLayout>
        }
      />
      <Route
        path="/attendance"
        element={
          <AuthLayout>
            <Attendance />
          </AuthLayout>
        }
      />
      <Route
        path="/grades"
        element={
          <AuthLayout>
            <Grades />
          </AuthLayout>
        }
      />
      <Route
        path="/messages"
        element={
          <AuthLayout>
            <Messages />
          </AuthLayout>
        }
      />
      <Route
        path="/calendar"
        element={
          <AuthLayout>
            <CalendarPage />
          </AuthLayout>
        }
      />
      <Route
        path="/payments"
        element={
          <AuthLayout>
            <Payments />
          </AuthLayout>
        }
      />
      <Route
        path="/announcements"
        element={
          <AuthLayout>
            <Announcements />
          </AuthLayout>
        }
      />
      <Route
        path="/admin"
        element={
          <AuthLayout>
            <Admin />
          </AuthLayout>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
