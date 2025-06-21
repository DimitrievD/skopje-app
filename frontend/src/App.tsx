import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header/Header';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider, useAuth } from './AuthContext';
import styles from './App.module.css';

// A component just for demonstrating the protected route
const CreateEventPage = () => (
    <div style={{padding: '2rem'}}>
        <h2>Create a New Event</h2>
        <p>Only users with the 'creator' role can see this page.</p>
    </div>
);


function App() {
  return (
    <AuthProvider>
        <Router>
            <div className={styles.container}>
                <Header />
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/login" element={<LoginPage />} />
                    
                    {/* Protected Route Example */}
                    <Route element={<ProtectedRoute allowedRoles={['creator']} />}>
                        <Route path="/create-event" element={<CreateEventPage />} />
                    </Route>
                </Routes>
            </div>
        </Router>
    </AuthProvider>
  );
}

export default App;