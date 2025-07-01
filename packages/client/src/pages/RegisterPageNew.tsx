import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { authAPI } from '../services/apiService';
import styles from './RegisterPage.module.css';

const RegisterPage: React.FC = () => {
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const validatePassword = (password: string) => {
        const requirements = {
            length: password.length >= 6,
            lowercase: /[a-z]/.test(password),
            uppercase: /[A-Z]/.test(password),
            number: /\d/.test(password)
        };
        
        const score = Object.values(requirements).filter(Boolean).length;
        return { requirements, score };
    };

    const getPasswordStrength = (score: number) => {
        if (score < 2) return { text: 'Weak', class: styles.strengthWeak };
        if (score < 4) return { text: 'Medium', class: styles.strengthMedium };
        return { text: 'Strong', class: styles.strengthStrong };
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        // Validate passwords match
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        // Validate password length
        if (password.length < 6) {
            setError('Password must be at least 6 characters long');
            return;
        }

        setLoading(true);

        try {
            const response = await authAPI.register(email, password, firstName, lastName, username);
            setSuccess(response.data.message || 'Registration successful! Please check your email to verify your account.');
            setEmail('');
            setUsername('');
            setPassword('');
            setConfirmPassword('');
            setFirstName('');
            setLastName('');
        } catch (err: unknown) {
            const errorMessage = err && typeof err === 'object' && 'response' in err
                ? (err as { response?: { data?: { message?: string } } }).response?.data?.message || 'Failed to register. Please try again.'
                : 'Failed to register. Please try again.';
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const passwordValidation = validatePassword(password);
    const passwordStrength = getPasswordStrength(passwordValidation.score);

    return (
        <div className={styles.container}>
            <div className={styles.registerCard}>
                <h2 className={styles.title}>Join YourSkopje</h2>
                <p className={styles.subtitle}>Create your account to discover amazing events and experiences</p>
                
                {success && (
                    <div className={styles.successMessage}>
                        {success}
                    </div>
                )}

                {error && (
                    <div className={styles.errorMessage}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.formRow}>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>
                                First Name
                            </label>
                            <input 
                                type="text" 
                                value={firstName} 
                                onChange={(e) => setFirstName(e.target.value)} 
                                required 
                                disabled={loading}
                                placeholder="Enter your first name"
                                className={styles.input}
                            />
                        </div>
                        
                        <div className={styles.formGroup}>
                            <label className={styles.label}>
                                Last Name
                            </label>
                            <input 
                                type="text" 
                                value={lastName} 
                                onChange={(e) => setLastName(e.target.value)} 
                                required 
                                disabled={loading}
                                placeholder="Enter your last name"
                                className={styles.input}
                            />
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>
                            Email Address
                        </label>
                        <input 
                            type="email" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            required 
                            disabled={loading}
                            placeholder="Enter your email address"
                            className={styles.input}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>
                            Username
                        </label>
                        <input 
                            type="text" 
                            value={username} 
                            onChange={(e) => setUsername(e.target.value)} 
                            required 
                            disabled={loading}
                            placeholder="Choose a username"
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
                                placeholder="Create a strong password"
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
                        
                        {password && (
                            <>
                                <div className={`${styles.passwordStrength} ${passwordStrength.class}`}>
                                    Password strength: {passwordStrength.text}
                                </div>
                                
                                <div className={styles.requirements}>
                                    <div className={styles.requirementsTitle}>Password Requirements:</div>
                                    <ul className={styles.requirementsList}>
                                        <li className={`${styles.requirementItem} ${
                                            passwordValidation.requirements.length ? styles.requirementMet : styles.requirementNotMet
                                        }`}>
                                            {passwordValidation.requirements.length ? '✓' : '×'} At least 6 characters
                                        </li>
                                        <li className={`${styles.requirementItem} ${
                                            passwordValidation.requirements.lowercase ? styles.requirementMet : styles.requirementNotMet
                                        }`}>
                                            {passwordValidation.requirements.lowercase ? '✓' : '×'} One lowercase letter
                                        </li>
                                        <li className={`${styles.requirementItem} ${
                                            passwordValidation.requirements.uppercase ? styles.requirementMet : styles.requirementNotMet
                                        }`}>
                                            {passwordValidation.requirements.uppercase ? '✓' : '×'} One uppercase letter
                                        </li>
                                        <li className={`${styles.requirementItem} ${
                                            passwordValidation.requirements.number ? styles.requirementMet : styles.requirementNotMet
                                        }`}>
                                            {passwordValidation.requirements.number ? '✓' : '×'} One number
                                        </li>
                                    </ul>
                                </div>
                            </>
                        )}
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>
                            Confirm Password
                        </label>
                        <div className={styles.inputContainer}>
                            <input 
                                type={showConfirmPassword ? "text" : "password"} 
                                value={confirmPassword} 
                                onChange={(e) => setConfirmPassword(e.target.value)} 
                                required 
                                disabled={loading}
                                placeholder="Confirm your password"
                                className={`${styles.input} ${styles.inputWithIcon}`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className={styles.showPasswordButton}
                                disabled={loading}
                            >
                                {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
                            </button>
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading || password !== confirmPassword || password.length < 6}
                        className={styles.submitButton}
                    >
                        {loading ? 'Creating Account...' : 'Create Account'}
                    </button>
                </form>
                
                <div className={styles.footer}>
                    <p className={styles.footerText}>
                        Already have an account?
                    </p>
                    <Link 
                        to="/login" 
                        className={styles.loginLink}
                    >
                        Sign In
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
