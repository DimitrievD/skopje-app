import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import OAuthLogin from '../components/OAuthLogin/OAuthLogin';
import { useNotifications } from '../components/notifications/NotificationSystem';
import styles from './LoginPage.module.css';

interface User {
    id: number;
    email: string;
    role: string;
    created_at?: string;
}

const LoginPage: React.FC = () => {
    const [emailOrUsername, setEmailOrUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();
    const { login, user, setUser } = useAuth();
    const { addNotification } = useNotifications();

    // Redirect if already logged in
    React.useEffect(() => {
        if (user) {
            navigate('/');
        }
    }, [user, navigate]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await login(emailOrUsername, password);
            addNotification('success', 'Login successful! Welcome back.');
            navigate('/'); // Navigate to home after successful login
        } catch (err: unknown) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to log in. Please check your credentials.';
            setError(errorMessage);
            addNotification('error', errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const handleOAuthSuccess = (userData: unknown) => {
        setUser(userData as User | null);
        addNotification('success', 'Login successful! Welcome back.');
        navigate('/');
    };

    const handleOAuthError = (errorMessage: string) => {
        setError(errorMessage);
        addNotification('error', errorMessage);
    };

    return (
        <div className={styles.container}>
            <div className={styles.loginCard}>
                <h2 className={styles.title}>Welcome Back</h2>
                <p className={styles.subtitle}>Sign in to your YourSkopje account</p>
                
                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.formGroup}>
                        <label className={styles.label}>
                            Email or Username
                        </label>
                        <input 
                            type="text" 
                            value={emailOrUsername} 
                            onChange={(e) => setEmailOrUsername(e.target.value)} 
                            required 
                            disabled={loading}
                            placeholder="Enter your email or username"
                            className={styles.input}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>
                            Password
                        </label>
                        <div className={styles.inputContainer}>
                            <input 
                                type={showPassword ? "text" : "password"} 
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                                required 
                                disabled={loading}
                                placeholder="Enter your password"
                                className={`${styles.input} ${styles.inputWithIcon}`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className={styles.showPasswordButton}
                                disabled={loading}
                            >
                                {showPassword ? '👁️' : '👁️‍🗨️'}
                            </button>
                        </div>
                    </div>

                    {error && (
                        <div className={styles.errorMessage}>
                            {error}
                        </div>
                    )}

                    <button 
                        type="submit" 
                        disabled={loading}
                        className={styles.submitButton}
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>

                    <div className={styles.forgotPassword}>
                        <Link 
                            to="/forgot-password" 
                            className={styles.forgotPasswordLink}
                        >
                            Forgot your password?
                        </Link>
                    </div>
                </form>

                <div className={styles.divider}>
                    <span>or continue with</span>
                </div>

                <OAuthLogin 
                    onSuccess={handleOAuthSuccess}
                    onError={handleOAuthError}
                />
                
                <div className={styles.footer}>
                    <p className={styles.footerText}>
                        Don't have an account?
                    </p>
                    <Link 
                        to="/register" 
                        className={styles.registerLink}
                    >
                        Create Account
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;