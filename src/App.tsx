import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import ExpertList from './pages/ExpertList';
import ExpertProfile from './pages/ExpertProfile';
import Feedback from './pages/Feedback';
import ExpertSignup from './pages/ExpertSignup';
import Chat from './pages/Chat';
import Login from './pages/Login';
import Signup from './pages/Signup';
import JoinNetwork from './pages/JoinNetwork';
import AdminDashboard from './pages/AdminDashboard';
import ComfortSpace from './pages/ComfortSpace';
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />

            {/* Protected Routes */}
            <Route path="experts" element={
              <PrivateRoute>
                <ExpertList />
              </PrivateRoute>
            } />
            <Route path="expert/:id" element={
              <PrivateRoute>
                <ExpertProfile />
              </PrivateRoute>
            } />
            <Route path="chat/:expertId" element={
              <PrivateRoute>
                <Chat />
              </PrivateRoute>
            } />

            <Route path="join" element={<JoinNetwork />} />
            <Route path="admin" element={
              <PrivateRoute>
                <AdminDashboard />
              </PrivateRoute>
            } />

            <Route path="expert-signup" element={<ExpertSignup />} />
            <Route path="feedback" element={<Feedback />} />
            <Route path="reconfort" element={<ComfortSpace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
 