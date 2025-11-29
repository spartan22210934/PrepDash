import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import { ToastProvider } from './context/ToastContext.jsx';
import PrivateRoute from './components/PrivateRoute.jsx';
import Layout from './components/Layout.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import InterviewDetail from './pages/InterviewDetail.jsx';
import AddInterview from './pages/AddInterview.jsx';
import ResumeManager from './pages/ResumeManager.jsx';
import Curriculum from './pages/Curriculum.jsx';
import TestInterface from './pages/TestInterface.jsx';
import TestResult from './pages/TestResult.jsx';

const AppRoutes = () => {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
      <Route path="/register" element={user ? <Navigate to="/" /> : <Register />} />
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/interviews/:id"
        element={
          <PrivateRoute>
            <Layout>
              <InterviewDetail />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/interviews/new"
        element={
          <PrivateRoute>
            <Layout>
              <AddInterview />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/resumes"
        element={
          <PrivateRoute>
            <Layout>
              <ResumeManager />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/curriculum"
        element={
          <PrivateRoute>
            <Layout>
              <Curriculum />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/tests"
        element={
          <PrivateRoute>
            <Layout>
              <TestInterface />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/tests/:id"
        element={
          <PrivateRoute>
            <Layout>
              <TestResult />
            </Layout>
          </PrivateRoute>
        }
      />
    </Routes>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <ToastProvider>
          <AppRoutes />
        </ToastProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;

