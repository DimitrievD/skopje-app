import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import CookieConsent from './components/CookieConsent/CookieConsent';
import HomePage from './pages/HomePage';
import NewHomePage from './pages/NewHomePage';
import LoginPage from './pages/auth/LoginPage';
import LoginPageEnhanced from './pages/_archive/LoginPageEnhanced';
import RegisterPage from './pages/RegisterPage';
import EmailVerificationPage from './pages/EmailVerificationPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ForgotPasswordPageEnhanced from './pages/_archive/ForgotPasswordPageEnhanced';
import ResetPasswordPage from './pages/ResetPasswordPage';
import ResetPasswordPageEnhanced from './pages/_archive/ResetPasswordPageEnhanced';
import CreateEventPage from './pages/CreateEventPage/CreateEventPage';
import MyEventsPage from './pages/MyEventsPage/MyEventsPage';
import MySavedEventsPage from './pages/MySavedEventsPage';
import CalendarPageNew from './pages/CalendarPage/CalendarPageNew';
import CalendarPage from './pages/CalendarPage/CalendarPage';
import TourismPage from './pages/TourismPage/TourismPage';
import CulturePage from './pages/CulturePage/CulturePage';
import FoodPage from './pages/FoodPage/FoodPage';
import AboutPage from './pages/AboutPage/AboutPage';
import ContactPage from './pages/ContactPage/ContactPage';
import HelpPage from './pages/HelpPage/HelpPage';
import TestApiPage from './pages/_archive/TestApiPage';
import EventDetailsPage from './pages/EventDetailsPage/EventDetailsPage';
import EventDetailPageEnhanced from './pages/_archive/EventDetailPageEnhanced';
import EventsPage from './pages/EventsPage';
import ProtectedRoute from './components/ProtectedRoute';
// import ConditionalEventRoute from './components/ConditionalEventRoute'; // No longer needed with role-based routing
import { AuthProvider } from './AuthContext';
import styles from './App.module.css';
import AnalyticsDashboard from './pages/AnalyticsDashboard/AnalyticsDashboard';
import PrivacyPage from './pages/PrivacyPage/PrivacyPage';
import TermsPage from './pages/TermsPage/TermsPage';
import MapDemo from './pages/_archive/MapDemo';
import MapPage from './pages/MapPage';
import UnifiedMapPage from './pages/UnifiedMapPage';
import CityLifePage from './pages/CityLifePage/CityLifePage';
import LivingPage from './pages/LivingPage/LivingPage';

// ... existing imports ...

import SeeAndDoPage from './pages/SeeAndDoPage/SeeAndDoPage';
import ItemDetailPage from './pages/ItemDetailPage/ItemDetailPage';
// OAuth callback pages
import OAuthSuccessPage from './pages/auth/OAuthSuccessPage';
import OAuthErrorPage from './pages/auth/OAuthErrorPage';
import OAuthTestPage from './pages/_archive/OAuthTestPage';
// New article pages
import ArticlesPage from './pages/ArticlesPage/ArticlesPage';
import ArticlePage from './pages/ArticlePage/ArticlePage';
import UnauthorizedPage from './pages/UnauthorizedPage';
import DebugPage from './pages/_archive/DebugPage';
import DebugAuthPage from './pages/_archive/DebugAuthPage';

// Import dashboard components
import CreateArticlePage from './pages/dashboards/CreateArticlePage';
import CreateVenuePage from './pages/dashboards/CreateVenuePage';
import MyVenuePage from './pages/dashboards/MyVenuePage';
import AdminDashboard from './pages/dashboards/AdminDashboardFixed';
import UserManagement from './pages/UserManagement/UserManagement';
import ProfilePage from './pages/ProfilePage/ProfilePage';
import { NotificationProvider } from './components/notifications/NotificationSystem';
import VenueRatingsDemoPage from './pages/_archive/VenueRatingsDemoPage';
import { SessionWrapper } from './components/SessionWrapper';

function App() {
    return (
        <AuthProvider>
            <NotificationProvider>
                <SessionWrapper>
                    <Router>
                        <div className={`${styles.container} gpu-accelerated`}>
                            <Header />
                            <main className="fade-in-up animate-breathe">
                                <Routes>
                                    {/* Debug Route */}
                                    <Route path="/debug" element={<DebugPage />} />
                                    <Route path="/debug-auth" element={<DebugAuthPage />} />

                                    {/* Public Routes */}
                                    <Route path="/" element={<NewHomePage />} />
                                    <Route path="/old-homepage" element={<HomePage />} />
                                    <Route path="/newhomepage" element={<NewHomePage />} />
                                    <Route path="/login" element={<LoginPageEnhanced />} />
                                    <Route path="/login-old" element={<LoginPage />} />
                                    <Route path="/register" element={<RegisterPage />} />
                                    <Route path="/verify-email" element={<EmailVerificationPage />} />
                                    <Route path="/forgot-password" element={<ForgotPasswordPageEnhanced />} />
                                    <Route path="/forgot-password-old" element={<ForgotPasswordPage />} />
                                    <Route path="/reset-password" element={<ResetPasswordPageEnhanced />} />
                                    <Route path="/reset-password-old" element={<ResetPasswordPage />} />
                                    <Route path="/unauthorized" element={<UnauthorizedPage />} />
                                    <Route path="/calendar" element={<CalendarPage />} />
                                    <Route path="/calendar-new" element={<CalendarPageNew />} />
                                    <Route path="/events" element={<EventsPage />} />
                                    <Route path="/event/:id" element={<EventDetailPageEnhanced />} />
                                    <Route path="/event-old/:id" element={<EventDetailsPage />} />
                                    <Route path="/events/:id" element={<EventDetailPageEnhanced />} />

                                    {/* OAuth callback routes */}
                                    <Route path="/auth/success" element={<OAuthSuccessPage />} />
                                    <Route path="/auth/error" element={<OAuthErrorPage />} />
                                    <Route path="/oauth-test" element={<OAuthTestPage />} />

                                    {/* Info Pages */}
                                    <Route path="/tourism" element={<TourismPage />} />
                                    <Route path="/culture" element={<CulturePage />} />
                                    <Route path="/food" element={<FoodPage />} />
                                    <Route path="/see-and-do" element={<SeeAndDoPage />} />
                                    <Route path="/city-life" element={<CityLifePage />} />
                                    <Route path="/living" element={<LivingPage />} />
                                    <Route path="/see-and-do/:slug" element={<ItemDetailPage />} />

                                    {/* New Article Routes */}
                                    <Route path="/articles" element={<ArticlesPage />} />
                                    <Route path="/articles/:slug" element={<ArticlePage />} />

                                    <Route path="/test-api" element={<TestApiPage />} />
                                    <Route path="/map" element={<MapPage />} />
                                    <Route path="/map-demo" element={<MapDemo />} />
                                    <Route path="/map-old" element={<UnifiedMapPage />} />
                                    <Route path="/venue-ratings-demo" element={<VenueRatingsDemoPage />} />
                                    <Route path="/about" element={<AboutPage />} />
                                    <Route path="/contact" element={<ContactPage />} />
                                    <Route path="/privacy" element={<PrivacyPage />} />
                                    <Route path="/terms" element={<TermsPage />} />
                                    <Route path="/help" element={<HelpPage />} />

                                    {/* Protected Routes - Require Authentication */}
                                    <Route element={<ProtectedRoute allowedRoles={['user', 'admin', 'creator']} />}>
                                        <Route path="/my-events" element={<MyEventsPage />} />
                                        <Route path="/my-saved-events" element={<MySavedEventsPage />} />
                                        <Route path="/profile" element={<ProfilePage />} />
                                    </Route>

                                    {/* Creator/Admin Only Routes */}
                                    <Route element={<ProtectedRoute allowedRoles={['creator', 'admin', 'WRITER', 'ADMIN']} />}>
                                        <Route path="/create-event" element={<CreateEventPage />} />
                                        <Route path="/create-article" element={<CreateArticlePage />} />
                                    </Route>

                                    {/* Venue Owner Routes */}
                                    <Route element={<ProtectedRoute allowedRoles={['VENUE_OWNER', 'ADMIN']} />}>
                                        <Route path="/my-venue" element={<MyVenuePage />} />
                                    </Route>

                                    {/* Admin Only Routes */}
                                    <Route element={<ProtectedRoute allowedRoles={['admin', 'ADMIN']} />}>
                                        <Route path="/admin/analytics" element={<AnalyticsDashboard />} />
                                        <Route path="/admin/users" element={<UserManagement />} />
                                        <Route path="/admin" element={<AdminDashboard />} />
                                        <Route path="/venues/create" element={<CreateVenuePage />} />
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
                </SessionWrapper>
            </NotificationProvider>
        </AuthProvider>
    );
}

export default App;