import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import CookieConsent from './components/CookieConsent/CookieConsent';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import EmailVerificationPage from './pages/EmailVerificationPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import CreateEventPage from './pages/CreateEventPage/CreateEventPage';
import MyEventsPage from './pages/MyEventsPage/MyEventsPage';
import CalendarPage from './pages/CalendarPage/CalendarPage';
import TourismPage from './pages/TourismPage/TourismPage';
import CulturePage from './pages/CulturePage/CulturePage';
import FoodPage from './pages/FoodPage/FoodPage';
import AboutPage from './pages/AboutPage/AboutPage';
import ContactPage from './pages/ContactPage/ContactPage';
import HelpPage from './pages/HelpPage/HelpPage';
import EventDetailsPage from './pages/EventDetailsPage/EventDetailsPage';
import ProtectedRoute from './components/ProtectedRoute';
import ConditionalEventRoute from './components/ConditionalEventRoute';
import { AuthProvider } from './AuthContext';
import styles from './App.module.css';
import AnalyticsDashboard from './pages/AnalyticsDashboard/AnalyticsDashboard';
import PrivacyPage from './pages/PrivacyPage/PrivacyPage';
import TermsPage from './pages/TermsPage/TermsPage';
// OAuth callback pages
import OAuthSuccessPage from './pages/auth/OAuthSuccessPage';
import OAuthErrorPage from './pages/auth/OAuthErrorPage';
import OAuthTestPage from './pages/OAuthTestPage';

function App() {
  return (
    <AuthProvider>
        <Router>
            <div className={`${styles.container} gpu-accelerated`}>
                <Header />
                <main className="fade-in-up animate-breathe">
                    <Routes>
                        {/* Public Routes */}
                        <Route path="/" element={<HomePage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/register" element={<RegisterPage />} />
                        <Route path="/verify-email" element={<EmailVerificationPage />} />
                        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                        <Route path="/reset-password" element={<ResetPasswordPage />} />
                        <Route path="/calendar" element={<CalendarPage />} />
                        <Route path="/event/:id" element={<EventDetailsPage />} />
                        
                        {/* OAuth callback routes */}
                        <Route path="/auth/success" element={<OAuthSuccessPage />} />
                        <Route path="/auth/error" element={<OAuthErrorPage />} />
                        <Route path="/oauth-test" element={<OAuthTestPage />} />
                        
                        {/* Info Pages */}
                        <Route path="/tourism" element={<TourismPage />} />
                        <Route path="/culture" element={<CulturePage />} />
                        <Route path="/food" element={<FoodPage />} />
                        <Route path="/about" element={<AboutPage />} />
                        <Route path="/contact" element={<ContactPage />} />
                        <Route path="/privacy" element={<PrivacyPage />} />
                        <Route path="/terms" element={<TermsPage />} />
                        <Route path="/help" element={<HelpPage />} />
                        
                        {/* Protected Routes - Require Authentication */}
                        <Route element={<ProtectedRoute allowedRoles={['user', 'creator']} />}>
                            <Route path="/my-events" element={<MyEventsPage />} />
                        </Route>
                        
                        {/* Event Creation Route - Environment-aware access control */}
                        <Route path="/create-event" element={
                            <ConditionalEventRoute>
                                <CreateEventPage />
                            </ConditionalEventRoute>
                        } />

                        {/* Admin Analytics Route */}
                        <Route path="/admin" element={<ProtectedRoute allowedRoles={['creator', 'admin']} />}>
                            <Route path="analytics" element={<AnalyticsDashboard />} />
                        </Route>

                        {/* 404 Route */}
                        <Route path="*" element={
                            <div className="card-emotional animate-bounce" style={{ 
                                padding: '2rem', 
                                textAlign: 'center',
                                backgroundColor: 'white',
                                margin: '2rem',
                                borderRadius: '8px'
                            }}>
                                <h2 className="animate-text-reveal">Page Not Found</h2>
                                <p className="fade-in-up">The page you're looking for doesn't exist.</p>
                            </div>
                        } />
                    </Routes>
                </main>
                <Footer />
                <CookieConsent />
            </div>
        </Router>
    </AuthProvider>
  );
}

export default App;