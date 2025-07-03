import React, { useState, useEffect } from 'react';
import { useAuth } from '../../AuthContext';
import Button from '../../components/common/Button';
import './ProfilePage.css';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  isVerified: boolean;
  createdAt: string;
  lastLogin?: string;
  avatar?: string;
  bio?: string;
  preferences?: {
    emailNotifications: boolean;
    marketingEmails: boolean;
    eventReminders: boolean;
  };
}

const ProfilePage: React.FC = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    bio: '',
    emailNotifications: true,
    marketingEmails: false,
    eventReminders: true
  });

  useEffect(() => {
    if (user) {
      fetchProfile();
    }
  }, [user]);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/v1/auth/me', {
        credentials: 'include'
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch profile');
      }
      
      const data = await response.json();
      setProfile(data.user);
      setFormData({
        name: data.user.name || '',
        bio: data.user.bio || '',
        emailNotifications: data.user.preferences?.emailNotifications ?? true,
        marketingEmails: data.user.preferences?.marketingEmails ?? false,
        eventReminders: data.user.preferences?.eventReminders ?? true
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch profile');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setError(null);
      setSuccess(null);
      
      const response = await fetch('/api/v1/auth/me', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({
          name: formData.name,
          bio: formData.bio,
          preferences: {
            emailNotifications: formData.emailNotifications,
            marketingEmails: formData.marketingEmails,
            eventReminders: formData.eventReminders
          }
        })
      });

      if (!response.ok) {
        throw new Error('Failed to update profile');
      }

      await fetchProfile();
      setEditing(false);
      setSuccess('Profile updated successfully!');
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update profile');
    }
  };

  const handleCancel = () => {
    if (profile) {
      setFormData({
        name: profile.name || '',
        bio: profile.bio || '',
        emailNotifications: profile.preferences?.emailNotifications ?? true,
        marketingEmails: profile.preferences?.marketingEmails ?? false,
        eventReminders: profile.preferences?.eventReminders ?? true
      });
    }
    setEditing(false);
    setError(null);
  };

  if (loading) {
    return (
      <div className="profile-container">
        <div className="loading-card">
          <div className="loading-spinner"></div>
          <span>Loading profile...</span>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="profile-container">
        <div className="error-card">
          <h2>Profile Not Found</h2>
          <p>We couldn't load your profile information.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            {profile.avatar ? (
              <img src={profile.avatar} alt="Profile" />
            ) : (
              <div className="avatar-placeholder">
                {profile.name.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          <div className="profile-info">
            <h1>{profile.name}</h1>
            <p className="profile-email">{profile.email}</p>
            <span className={`role-badge role-${profile.role.toLowerCase()}`}>
              {profile.role}
            </span>
            <span className={`status-badge ${profile.isVerified ? 'verified' : 'unverified'}`}>
              {profile.isVerified ? '✓ Verified' : '⚠ Unverified'}
            </span>
          </div>
          <div className="profile-actions">
            {!editing ? (
              <Button onClick={() => setEditing(true)}>
                Edit Profile
              </Button>
            ) : (
              <div className="edit-actions">
                <Button variant="primary" onClick={handleSave}>
                  Save Changes
                </Button>
                <Button variant="outline" onClick={handleCancel}>
                  Cancel
                </Button>
              </div>
            )}
          </div>
        </div>

        <div className="profile-content">
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}
          
          {success && (
            <div className="success-message">
              {success}
            </div>
          )}

          <div className="profile-sections">
            {/* Basic Information */}
            <div className="profile-section">
              <h3>Basic Information</h3>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                {editing ? (
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                      setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="form-input"
                  />
                ) : (
                  <div className="form-value">{profile.name}</div>
                )}
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <div className="form-value">{profile.email}</div>
                <small className="form-note">Email cannot be changed here. Contact support if needed.</small>
              </div>

              <div className="form-group">
                <label htmlFor="bio">Bio</label>
                {editing ? (
                  <textarea
                    id="bio"
                    value={formData.bio}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => 
                      setFormData(prev => ({ ...prev, bio: e.target.value }))}
                    className="form-textarea"
                    rows={4}
                    placeholder="Tell us about yourself..."
                  />
                ) : (
                  <div className="form-value">
                    {profile.bio || 'No bio provided'}
                  </div>
                )}
              </div>
            </div>

            {/* Account Details */}
            <div className="profile-section">
              <h3>Account Details</h3>
              <div className="account-details">
                <div className="detail-item">
                  <label>Member Since</label>
                  <span>{new Date(profile.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="detail-item">
                  <label>Last Login</label>
                  <span>
                    {profile.lastLogin 
                      ? new Date(profile.lastLogin).toLocaleDateString()
                      : 'Never'
                    }
                  </span>
                </div>
                <div className="detail-item">
                  <label>Role</label>
                  <span>{profile.role}</span>
                </div>
              </div>
            </div>

            {/* Preferences */}
            <div className="profile-section">
              <h3>Notification Preferences</h3>
              <div className="preferences-list">
                <div className="preference-item">
                  <label>
                    {editing ? (
                      <input
                        type="checkbox"
                        checked={formData.emailNotifications}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                          setFormData(prev => ({ ...prev, emailNotifications: e.target.checked }))}
                      />
                    ) : (
                      <span className={`checkbox ${profile.preferences?.emailNotifications ? 'checked' : ''}`}>
                        {profile.preferences?.emailNotifications ? '✓' : '✗'}
                      </span>
                    )}
                    Email Notifications
                  </label>
                  <small>Receive important account and security notifications</small>
                </div>
                
                <div className="preference-item">
                  <label>
                    {editing ? (
                      <input
                        type="checkbox"
                        checked={formData.marketingEmails}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                          setFormData(prev => ({ ...prev, marketingEmails: e.target.checked }))}
                      />
                    ) : (
                      <span className={`checkbox ${profile.preferences?.marketingEmails ? 'checked' : ''}`}>
                        {profile.preferences?.marketingEmails ? '✓' : '✗'}
                      </span>
                    )}
                    Marketing Emails
                  </label>
                  <small>Receive updates about new features and events</small>
                </div>
                
                <div className="preference-item">
                  <label>
                    {editing ? (
                      <input
                        type="checkbox"
                        checked={formData.eventReminders}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                          setFormData(prev => ({ ...prev, eventReminders: e.target.checked }))}
                      />
                    ) : (
                      <span className={`checkbox ${profile.preferences?.eventReminders ? 'checked' : ''}`}>
                        {profile.preferences?.eventReminders ? '✓' : '✗'}
                      </span>
                    )}
                    Event Reminders
                  </label>
                  <small>Get reminded about events you're attending</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
