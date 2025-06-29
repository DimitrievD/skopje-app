import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NewHeader from './components/layout/NewHeader';
import NewFooter from './components/layout/NewFooter';
import CookieConsent from './components/CookieConsent/CookieConsent';
import HomePage from './pages/HomePage';
import NewHomePage from './pages/NewHomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import EmailVerificationPage from './pages/EmailVerificationPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import CreateEventPage from './pages/CreateEventPage/CreateEventPage';
import MyEventsPage from './pages/MyEventsPage/MyEventsPage';
import CalendarPageNew from './pages/CalendarPage/CalendarPageNew';
import CalendarPage from './pages/CalendarPage/CalendarPage';
import TourismPage from './pages/TourismPage/TourismPage';
import CulturePage from './pages/CulturePage/CulturePage';
import FoodPage from './pages/FoodPage/FoodPage';
import AboutPage from './pages/AboutPage/AboutPage';
import ContactPage from './pages/ContactPage/ContactPage';
import HelpPage from './pages/HelpPage/HelpPage';
import TestApiPage from './pages/TestApiPage';
import EventDetailsPage from './pages/EventDetailsPage/EventDetailsPage';
import ProtectedRoute from './components/ProtectedRoute';
// import ConditionalEventRoute from './components/ConditionalEventRoute'; // No longer needed with role-based routing
import { AuthProvider } from './AuthContext';
import styles from './App.module.css';
import AnalyticsDashboard from './pages/AnalyticsDashboard/AnalyticsDashboard';
import PrivacyPage from './pages/PrivacyPage/PrivacyPage';
import TermsPage from './pages/TermsPage/TermsPage';
import MapDemo from './pages/MapDemo';
import SeeAndDoPage from './pages/SeeAndDoPage/SeeAndDoPage';
import ItemDetailPage from './pages/ItemDetailPage/ItemDetailPage';
// OAuth callback pages
import OAuthSuccessPage from './pages/auth/OAuthSuccessPage';
import OAuthErrorPage from './pages/auth/OAuthErrorPage';
import OAuthTestPage from './pages/OAuthTestPage';
// New article pages
import ArticlesPage from './pages/ArticlesPage';
import ArticlePage from './pages/ArticlePage';
import UnauthorizedPage from './pages/UnauthorizedPage';
import DebugPage from './pages/DebugPage';

function App() {
  return (
    <AuthProvider>
        <Router>
            <div className={`${styles.container} gpu-accelerated`}>
                <NewHeader />
                <main className="fade-in-up animate-breathe">
                    <Routes>
                        {/* Debug Route */}
                        <Route path="/debug" element={<DebugPage />} />
                        
                        {/* Public Routes */}
                        <Route path="/" element={<NewHomePage />} />
                        <Route path="/old-homepage" element={<HomePage />} />
                        <Route path="/newhomepage" element={<NewHomePage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/register" element={<RegisterPage />} />
                        <Route path="/verify-email" element={<EmailVerificationPage />} />
                        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                        <Route path="/reset-password" element={<ResetPasswordPage />} />
                        <Route path="/unauthorized" element={<UnauthorizedPage />} />
                        <Route path="/calendar" element={<CalendarPage />} />
                        <Route path="/calendar-new" element={<CalendarPageNew />} />
                        <Route path="/event/:id" element={<EventDetailsPage />} />
                        
                        {/* OAuth callback routes */}
                        <Route path="/auth/success" element={<OAuthSuccessPage />} />
                        <Route path="/auth/error" element={<OAuthErrorPage />} />
                        <Route path="/oauth-test" element={<OAuthTestPage />} />
                        
                        {/* Info Pages */}
                        <Route path="/tourism" element={<TourismPage />} />
                        <Route path="/culture" element={<CulturePage />} />
                        <Route path="/food" element={<FoodPage />} />
                        <Route path="/see-and-do" element={<SeeAndDoPage />} />
                        <Route path="/see-and-do/:slug" element={<ItemDetailPage />} />
                        
                        {/* New Article Routes */}
                        <Route path="/articles" element={<ArticlesPage />} />
                        <Route path="/articles/:slug" element={<ArticlePage />} />
                        
                        <Route path="/test-api" element={<TestApiPage />} />
                        <Route path="/map" element={<MapDemo />} />
                        <Route path="/about" element={<AboutPage />} />
                        <Route path="/contact" element={<ContactPage />} />
                        <Route path="/privacy" element={<PrivacyPage />} />
                        <Route path="/terms" element={<TermsPage />} />
                        <Route path="/help" element={<HelpPage />} />
                        
                        {/* Protected Routes - Require Authentication */}
                        <Route element={<ProtectedRoute allowedRoles={['user', 'admin', 'creator']} />}>
                            <Route path="/my-events" element={<MyEventsPage />} />
                        </Route>
                        
                        {/* Creator/Admin Only Routes */}
                        <Route element={<ProtectedRoute allowedRoles={['creator', 'admin']} />}>
                            <Route path="/create-event" element={<CreateEventPage />} />
                        </Route>

                        {/* Admin Only Routes */}
                        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                            <Route path="/admin/analytics" element={<AnalyticsDashboard />} />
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
                <NewFooter />
                <CookieConsent />
            </div>
        </Router>
    </AuthProvider>
  );
}

export default App;