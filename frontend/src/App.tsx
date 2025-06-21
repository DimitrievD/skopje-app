import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CreateEventPage from './pages/CreateEventPage/CreateEventPage';
import MyEventsPage from './pages/MyEventsPage/MyEventsPage';
import CalendarPage from './pages/CalendarPage/CalendarPage';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './AuthContext';
import styles from './App.module.css';

function App() {
  return (
    <AuthProvider>
        <Router>
            <div className={styles.container}>
                <Header />
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/calendar" element={<CalendarPage />} />
                    
                    {/* Protected Routes - Require Authentication */}
                    <Route element={<ProtectedRoute allowedRoles={['user', 'creator']} />}>
                        <Route path="/my-events" element={<MyEventsPage />} />
                    </Route>
                    
                    {/* Creator-Only Routes */}
                    <Route element={<ProtectedRoute allowedRoles={['creator']} />}>
                        <Route path="/create-event" element={<CreateEventPage />} />
                    </Route>

                    {/* 404 Route */}
                    <Route path="*" element={
                        <div style={{ 
                            padding: '2rem', 
                            textAlign: 'center',
                            backgroundColor: 'white',
                            margin: '2rem',
                            borderRadius: '8px'
                        }}>
                            <h2>Page Not Found</h2>
                            <p>The page you're looking for doesn't exist.</p>
                        </div>
                    } />
                </Routes>
            </div>
        </Router>
    </AuthProvider>
  );
}

export default App;