import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { authAPI } from '../services/apiService';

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
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to register. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ 
            padding: '2rem', 
            maxWidth: '500px', 
            margin: '2rem auto',
            backgroundColor: 'white',
            borderRadius: '8px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
            <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Join YourSkopje</h2>
            
            {success && (
                <div style={{ 
                    color: 'green', 
                    marginBottom: '1rem',
                    padding: '0.75rem',
                    backgroundColor: '#d4edda',
                    border: '1px solid #c3e6cb',
                    borderRadius: '4px',
                    textAlign: 'center'
                }}>
                    {success}
                </div>
            )}

            {error && (
                <div style={{ 
                    color: 'red', 
                    marginBottom: '1rem',
                    padding: '0.75rem',
                    backgroundColor: '#f8d7da',
                    border: '1px solid #f5c6cb',
                    borderRadius: '4px',
                    textAlign: 'center'
                }}>
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                    <div style={{ flex: 1 }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                            First Name
                        </label>
                        <input 
                            type="text" 
                            value={firstName} 
                            onChange={(e) => setFirstName(e.target.value)} 
                            disabled={loading}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                fontSize: '1rem'
                            }}
                        />
                    </div>
                    <div style={{ flex: 1 }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                            Last Name
                        </label>
                        <input 
                            type="text" 
                            value={lastName} 
                            onChange={(e) => setLastName(e.target.value)} 
                            disabled={loading}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                fontSize: '1rem'
                            }}
                        />
                    </div>
                </div>

                <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                        Email *
                    </label>
                    <input 
                        type="email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        required 
                        disabled={loading}
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            border: '1px solid #ddd',
                            borderRadius: '4px',
                            fontSize: '1rem'
                        }}
                    />
                </div>

                <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                        Username <span style={{ fontSize: '0.9rem', color: '#666' }}>(Optional - for login)</span>
                    </label>
                    <input 
                        type="text" 
                        value={username} 
                        onChange={(e) => setUsername(e.target.value)} 
                        disabled={loading}
                        placeholder="alphanumeric and underscore only"
                        pattern="^[a-zA-Z0-9_]+$"
                        minLength={3}
                        maxLength={50}
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            border: '1px solid #ddd',
                            borderRadius: '4px',
                            fontSize: '1rem'
                        }}
                    />
                    <small style={{ color: '#666', fontSize: '0.8rem' }}>
                        Choose a username to login with instead of email
                    </small>
                </div>

                <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                        Password *
                    </label>
                    <div style={{ position: 'relative' }}>
                        <input 
                            type={showPassword ? "text" : "password"} 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                            disabled={loading}
                            minLength={6}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                paddingRight: '2.5rem',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                fontSize: '1rem'
                            }}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            style={{
                                position: 'absolute',
                                right: '0.5rem',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                fontSize: '0.9rem',
                                color: '#666',
                                padding: '0.25rem'
                            }}
                        >
                            {showPassword ? '👁️' : '👁️‍🗨️'}
                        </button>
                    </div>
                    <small style={{ color: '#666', fontSize: '0.8rem' }}>
                        Minimum 6 characters
                    </small>
                </div>                <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                        Confirm Password *
                    </label>
                    <div style={{ position: 'relative' }}>
                        <input 
                            type={showConfirmPassword ? "text" : "password"} 
                            value={confirmPassword} 
                            onChange={(e) => setConfirmPassword(e.target.value)} 
                            required 
                            disabled={loading}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                paddingRight: '2.5rem',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                fontSize: '1rem'
                            }}
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            style={{
                                position: 'absolute',
                                right: '0.5rem',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                fontSize: '0.9rem',
                                color: '#666',
                                padding: '0.25rem'
                            }}
                        >
                            {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
                        </button>
                    </div>
                </div>

                <button 
                    type="submit" 
                    disabled={loading || !!success}
                    style={{
                        width: '100%',
                        padding: '0.75rem',
                        backgroundColor: loading || !!success ? '#ccc' : '#FECD1A',
                        color: '#222831',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '1rem',
                        fontWeight: 'bold',
                        cursor: loading || !!success ? 'not-allowed' : 'pointer'
                    }}
                >
                    {loading ? 'Creating Account...' : 'Register'}
                </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                <p>Already have an account? <Link to="/login">Login here</Link></p>
            </div>

            {success && (
                <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                    <p style={{ color: '#666', fontSize: '0.9rem' }}>
                        Didn't receive the email? Check your spam folder or{' '}
                        <button
                            onClick={() => {
                                if (email) {
                                    authAPI.resendVerification(email)
                                        .then(() => setSuccess('Verification email resent! Please check your email.'))
                                        .catch((err) => setError(err.response?.data?.message || 'Failed to resend email'));
                                }
                            }}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: '#D72323',
                                cursor: 'pointer',
                                textDecoration: 'underline'
                            }}
                        >
                            resend verification email
                        </button>
                    </p>
                </div>
            )}
        </div>
    );
};

export default RegisterPage;
