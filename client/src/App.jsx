import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Dashboard from './pages/Dashboard';
import UploadResume from './pages/UploadResume';
import AnalyzeResume from './pages/AnalyzeResume';
import AnalysisResult from './pages/AnalysisResult';
import Profile from './pages/Profile';
import ChangePassword from './pages/ChangePassword';

function App() {
    return (
        <Router>
            <AuthProvider>
                <Toaster position="top-center" />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    <Route path="/reset-password/:token" element={<ResetPassword />} />

                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/profile"
                        element={
                            <ProtectedRoute>
                                <Profile />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/change-password"
                        element={
                            <ProtectedRoute>
                                <ChangePassword />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/upload"
                        element={
                            <ProtectedRoute>
                                <UploadResume />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/analyze"
                        element={
                            <ProtectedRoute>
                                <AnalyzeResume />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/analysis/:analysisId"
                        element={
                            <ProtectedRoute>
                                <AnalysisResult />
                            </ProtectedRoute>
                        }
                    />
                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </AuthProvider>
        </Router>
    );
}

export default App;
