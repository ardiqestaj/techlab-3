import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Layout/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Fields from './pages/Fields';
import FieldDetail from './pages/FieldDetail';
import CreateField from './pages/CreateField';
import EditField from './pages/EditField';
import Bookings from './pages/Bookings';
import MyBookings from './pages/MyBookings';
import Statistics from './pages/Statistics';
import Users from './pages/Users';
import Profile from './pages/Profile';

const PrivateRoute = ({ children, requireAdmin = false, requireModerator = false }) => {
  const { user, loading, isAdmin, isModerator } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (requireAdmin && !isAdmin()) {
    return <Navigate to="/" />;
  }

  if (requireModerator && !isModerator()) {
    return <Navigate to="/" />;
  }

  return children;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/"
        element={
          <>
            <Navbar />
            <Home />
          </>
        }
      />
      <Route
        path="/fields"
        element={
          <>
            <Navbar />
            <Fields />
          </>
        }
      />
      <Route
        path="/fields/:id"
        element={
          <>
            <Navbar />
            <FieldDetail />
          </>
        }
      />
      <Route
        path="/fields/create"
        element={
          <PrivateRoute requireAdmin>
            <Navbar />
            <CreateField />
          </PrivateRoute>
        }
      />
      <Route
        path="/fields/:id/edit"
        element={
          <PrivateRoute requireModerator>
            <Navbar />
            <EditField />
          </PrivateRoute>
        }
      />
      <Route
        path="/bookings"
        element={
          <PrivateRoute requireModerator>
            <Navbar />
            <Bookings />
          </PrivateRoute>
        }
      />
      <Route
        path="/my-bookings"
        element={
          <PrivateRoute>
            <Navbar />
            <MyBookings />
          </PrivateRoute>
        }
      />
      <Route
        path="/statistics"
        element={
          <PrivateRoute requireModerator>
            <Navbar />
            <Statistics />
          </PrivateRoute>
        }
      />
      <Route
        path="/users"
        element={
          <PrivateRoute requireModerator>
            <Navbar />
            <Users />
          </PrivateRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <PrivateRoute>
            <Navbar />
            <Profile />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;

