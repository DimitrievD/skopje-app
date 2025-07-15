import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../AuthContext';
import { 
  Users, 
  Calendar, 
  FileText, 
  BarChart3, 
  Plus, 
  Trash2, 
  Eye, 
  ArrowLeft, 
  AlertCircle,
  Shield,
  Activity,
  MapPin,
  Edit
} from 'lucide-react';

interface User {
  id: number;
  email: string;
  username?: string;
  firstName?: string;
  lastName?: string;
  role: string;
  isEmailVerified: boolean;
  createdAt: string;
}

interface Event {
  id: number;
  title: string;
  start_date: string;
  status: string;
  attendees_count?: number;
  location?: { name: string };
}

interface Article {
  id: number;
  title: string;
  slug: string;
  status: string;
  created_at: string;
}

interface Venue {
  id: number;
  name: string;
  description?: string;
  address?: string;
  phone?: string;
  email?: string;
  website?: string;
  type: string;
  status: string;
  created_at: string;
}

type TabType = 'overview' | 'users' | 'events' | 'venues' | 'articles' | 'analytics';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [users, setUsers] = useState<User[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [venues, setVenues] = useState<Venue[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Create User Form
  const [showUserForm, setShowUserForm] = useState(false);
  const [userFormData, setUserFormData] = useState({
    email: '',
    username: '',
    password: '',
    firstName: '',
    lastName: '',
    role: 'USER',
    isEmailVerified: true
  });

  // Edit User Form
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [editUserFormData, setEditUserFormData] = useState({
    email: '',
    username: '',
    firstName: '',
    lastName: '',
    role: 'USER',
    isEmailVerified: true
  });

  // Edit Event Form
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [editEventFormData, setEditEventFormData] = useState({
    title: '',
    status: 'draft'
  });

  // Edit Venue Form
  const [editingVenue, setEditingVenue] = useState<Venue | null>(null);
  const [editVenueFormData, setEditVenueFormData] = useState({
    name: '',
    description: '',
    address: '',
    phone: '',
    email: '',
    website: '',
    type: 'restaurant',
    status: 'active'
  });

  // Edit Article Form
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [editArticleFormData, setEditArticleFormData] = useState({
    title: '',
    status: 'draft'
  });

  useEffect(() => {
    if (user && user.role === 'ADMIN') {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      const token = localStorage.getItem('auth_token');
      const headers: Record<string, string> = {
        'Content-Type': 'application/json'
      };
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      
      // Fetch all dashboard data
      const [usersRes, eventsRes, venuesRes, articlesRes, analyticsRes] = await Promise.all([
        fetch('/api/v1/admin/users', {
          credentials: 'include',
          headers
        }),
        fetch('/api/v1/admin/events', {
          credentials: 'include',
          headers
        }),
        fetch('/api/v1/admin/venues', {
          credentials: 'include',
          headers
        }),
        fetch('/api/v1/admin/articles', {
          credentials: 'include',
          headers
        }),
        fetch('/api/v1/admin/analytics', {
          credentials: 'include',
          headers
        })
      ]);

      if (usersRes.ok) {
        const usersData = await usersRes.json();
        const users = usersData.data?.users || usersData.data || usersData;
        setUsers(Array.isArray(users) ? users : []);
      }

      if (eventsRes.ok) {
        const eventsData = await eventsRes.json();
        const events = eventsData.data?.events || eventsData.data || eventsData.events || eventsData;
        setEvents(Array.isArray(events) ? events : []);
      }

      if (venuesRes.ok) {
        const venuesData = await venuesRes.json();
        const venues = venuesData.data?.venues || venuesData.data || venuesData;
        setVenues(Array.isArray(venues) ? venues : []);
      }

      if (articlesRes.ok) {
        const articlesData = await articlesRes.json();
        const articles = articlesData.data?.articles || articlesData.data || articlesData;
        setArticles(Array.isArray(articles) ? articles : []);
      }

      if (analyticsRes.ok) {
        // Analytics data received but not currently used in UI
        await analyticsRes.json();
      }
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Client-side validation
    if (!userFormData.email.trim()) {
      setError('Email is required');
      return;
    }
    
    if (!userFormData.password || userFormData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }
    
    try {
      const token = localStorage.getItem('auth_token');
      const headers: Record<string, string> = {
        'Content-Type': 'application/json'
      };
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      
      const response = await fetch('/api/v1/admin/users', {
        method: 'POST',
        headers,
        credentials: 'include',
        body: JSON.stringify(userFormData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        
        if (errorData.details && Array.isArray(errorData.details)) {
          // Handle validation errors
          const errorMessages = errorData.details.map((detail: { field: string; message: string }) => 
            `${detail.field}: ${detail.message}`
          ).join('\n');
          throw new Error(errorMessages);
        }
        
        throw new Error(errorData.error || 'Failed to create user');
      }

      await fetchDashboardData(); // Refresh data
      setShowUserForm(false);
      setUserFormData({
        email: '',
        username: '',
        password: '',
        firstName: '',
        lastName: '',
        role: 'USER',
        isEmailVerified: true
      });
      setError(null); // Clear any previous errors
      
    } catch (err) {
      console.error('User creation error:', err);
      setError(err instanceof Error ? err.message : 'Failed to create user');
    }
  };

  const handleDeleteUser = async (userId: number) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    
    try {
      const response = await fetch(`/api/v1/admin/users/${userId}`, {
        method: 'DELETE',
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error('Failed to delete user');
      }

      await fetchDashboardData(); // Refresh data
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete user');
    }
  };

  const handleDeleteEvent = async (eventId: number) => {
    if (!confirm('Are you sure you want to delete this event?')) return;
    
    try {
      const response = await fetch(`/api/v1/admin/events/${eventId}`, {
        method: 'DELETE',
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error('Failed to delete event');
      }

      await fetchDashboardData(); // Refresh data
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete event');
    }
  };

  const handleDeleteVenue = async (venueId: number) => {
    if (!confirm('Are you sure you want to delete this venue?')) return;
    
    try {
      const response = await fetch(`/api/v1/admin/venues/${venueId}`, {
        method: 'DELETE',
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error('Failed to delete venue');
      }

      await fetchDashboardData(); // Refresh data
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete venue');
    }
  };

  const handleDeleteArticle = async (articleId: number) => {
    if (!confirm('Are you sure you want to delete this article?')) return;
    
    try {
      const response = await fetch(`/api/v1/admin/articles/${articleId}`, {
        method: 'DELETE',
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error('Failed to delete article');
      }

      await fetchDashboardData(); // Refresh data
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete article');
    }
  };

  // Edit handlers
  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setEditUserFormData({
      email: user.email,
      username: user.username || '',
      firstName: user.firstName || '',
      lastName: user.lastName || '',
      role: user.role,
      isEmailVerified: user.isEmailVerified
    });
  };

  const handleUpdateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!editingUser) return;
    
    try {
      const token = localStorage.getItem('auth_token');
      const headers: Record<string, string> = {
        'Content-Type': 'application/json'
      };
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      
      const response = await fetch(`/api/v1/admin/users/${editingUser.id}`, {
        method: 'PUT',
        headers,
        credentials: 'include',
        body: JSON.stringify(editUserFormData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to update user');
      }

      await fetchDashboardData(); // Refresh data
      setEditingUser(null);
      setError(null);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update user');
    }
  };

  const handleEditEvent = (event: Event) => {
    setEditingEvent(event);
    setEditEventFormData({
      title: event.title,
      status: event.status
    });
  };

  const handleUpdateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!editingEvent) return;
    
    try {
      const response = await fetch(`/api/v1/admin/events/${editingEvent.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(editEventFormData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to update event');
      }

      await fetchDashboardData(); // Refresh data
      setEditingEvent(null);
      setError(null);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update event');
    }
  };

  const handleEditVenue = (venue: Venue) => {
    setEditingVenue(venue);
    setEditVenueFormData({
      name: venue.name,
      description: venue.description || '',
      address: venue.address || '',
      phone: venue.phone || '',
      email: venue.email || '',
      website: venue.website || '',
      type: venue.type,
      status: venue.status
    });
  };

  const handleUpdateVenue = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!editingVenue) return;
    
    try {
      const response = await fetch(`/api/v1/admin/venues/${editingVenue.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(editVenueFormData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to update venue');
      }

      await fetchDashboardData(); // Refresh data
      setEditingVenue(null);
      setError(null);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update venue');
    }
  };

  const handleEditArticle = (article: Article) => {
    setEditingArticle(article);
    setEditArticleFormData({
      title: article.title,
      status: article.status
    });
  };

  const handleUpdateArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!editingArticle) return;
    
    try {
      const response = await fetch(`/api/v1/admin/articles/${editingArticle.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(editArticleFormData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to update article');
      }

      await fetchDashboardData(); // Refresh data
      setEditingArticle(null);
      setError(null);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update article');
    }
  };

  if (!user || user.role !== 'ADMIN') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">Access Denied</h2>
          <p className="text-gray-600 mb-4">
            You need admin permissions to access this dashboard.
          </p>
          <button
            onClick={() => navigate('/')}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-gray-600 hover:text-gray-900 mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600 mt-2">
                Manage users, content, and system analytics
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Shield className="w-8 h-8 text-red-600" />
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-start">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 mr-3" />
              <div>
                <h3 className="text-sm font-medium text-red-800">Error</h3>
                <p className="text-sm text-red-700 mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { key: 'overview', label: 'Overview', icon: BarChart3 },
                { key: 'users', label: 'Users', icon: Users },
                { key: 'events', label: 'Events', icon: Calendar },
                { key: 'venues', label: 'Venues', icon: MapPin },
                { key: 'articles', label: 'Articles', icon: FileText },
                { key: 'analytics', label: 'Analytics', icon: Activity }
              ].map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key as TabType)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center ${
                    activeTab === key
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center">
                  <Users className="w-8 h-8 text-blue-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Users</p>
                    <p className="text-2xl font-bold text-gray-900">{Array.isArray(users) ? users.length : 0}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center">
                  <Calendar className="w-8 h-8 text-green-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Events</p>
                    <p className="text-2xl font-bold text-gray-900">{Array.isArray(events) ? events.length : 0}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center">
                  <MapPin className="w-8 h-8 text-indigo-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Venues</p>
                    <p className="text-2xl font-bold text-gray-900">{Array.isArray(venues) ? venues.length : 0}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center">
                  <FileText className="w-8 h-8 text-purple-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Articles</p>
                    <p className="text-2xl font-bold text-gray-900">{Array.isArray(articles) ? articles.length : 0}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">User Management</h2>
              <button
                onClick={() => setShowUserForm(true)}
                className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add User
              </button>
            </div>

            {/* Create User Form */}
            {showUserForm && (
              <div className="mb-6 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Create New User</h3>
                <form onSubmit={handleCreateUser} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      value={userFormData.email}
                      onChange={(e) => setUserFormData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                    <input
                      type="text"
                      value={userFormData.username}
                      onChange={(e) => setUserFormData(prev => ({ ...prev, username: e.target.value }))}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <input
                      type="password"
                      value={userFormData.password}
                      onChange={(e) => setUserFormData(prev => ({ ...prev, password: e.target.value }))}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                    <select
                      value={userFormData.role}
                      onChange={(e) => setUserFormData(prev => ({ ...prev, role: e.target.value }))}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="USER">User</option>
                      <option value="WRITER">Writer</option>
                      <option value="VENUE_OWNER">Venue Owner</option>
                      <option value="ADMIN">Admin</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={userFormData.isEmailVerified}
                        onChange={(e) => setUserFormData(prev => ({ ...prev, isEmailVerified: e.target.checked }))}
                        className="mr-2"
                      />
                      <label className="text-sm text-gray-700">Email Verified</label>
                    </div>
                  </div>
                  <div className="md:col-span-2 flex gap-4">
                    <button
                      type="submit"
                      className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
                    >
                      Create User
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowUserForm(false)}
                      className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Edit User Form */}
            {editingUser && (
              <div className="mb-6 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Edit User</h3>
                <form onSubmit={handleUpdateUser} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      value={editUserFormData.email}
                      onChange={(e) => setEditUserFormData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                    <input
                      type="text"
                      value={editUserFormData.username}
                      onChange={(e) => setEditUserFormData(prev => ({ ...prev, username: e.target.value }))}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                    <input
                      type="text"
                      value={editUserFormData.firstName}
                      onChange={(e) => setEditUserFormData(prev => ({ ...prev, firstName: e.target.value }))}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                    <input
                      type="text"
                      value={editUserFormData.lastName}
                      onChange={(e) => setEditUserFormData(prev => ({ ...prev, lastName: e.target.value }))}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                    <select
                      value={editUserFormData.role}
                      onChange={(e) => setEditUserFormData(prev => ({ ...prev, role: e.target.value }))}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="USER">User</option>
                      <option value="WRITER">Writer</option>
                      <option value="VENUE_OWNER">Venue Owner</option>
                      <option value="ADMIN">Admin</option>
                    </select>
                  </div>
                  <div>
                    <div className="flex items-center mt-6">
                      <input
                        type="checkbox"
                        checked={editUserFormData.isEmailVerified}
                        onChange={(e) => setEditUserFormData(prev => ({ ...prev, isEmailVerified: e.target.checked }))}
                        className="mr-2"
                      />
                      <label className="text-sm text-gray-700">Email Verified</label>
                    </div>
                  </div>
                  <div className="md:col-span-2 flex gap-4">
                    <button
                      type="submit"
                      className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
                    >
                      Update User
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingUser(null)}
                      className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        User
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Role
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Created
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {Array.isArray(users) && users.map((user) => (
                      <tr key={user.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {user.firstName} {user.lastName}
                            </div>
                            <div className="text-sm text-gray-500">{user.email}</div>
                            {user.username && (
                              <div className="text-xs text-gray-400">@{user.username}</div>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                            user.role === 'ADMIN' ? 'bg-red-100 text-red-800' :
                            user.role === 'WRITER' ? 'bg-purple-100 text-purple-800' :
                            user.role === 'VENUE_OWNER' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                            user.isEmailVerified ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {user.isEmailVerified ? 'Verified' : 'Unverified'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(user.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button
                            onClick={() => handleEditUser(user)}
                            className="text-blue-600 hover:text-blue-900 mr-4"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteUser(user.id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Events Tab */}
        {activeTab === 'events' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Event Management</h2>
              <button
                onClick={() => navigate('/create-event')}
                className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Event
              </button>
            </div>

            {/* Edit Event Form */}
            {editingEvent && (
              <div className="mb-6 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Edit Event</h3>
                <form onSubmit={handleUpdateEvent} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                    <input
                      type="text"
                      value={editEventFormData.title}
                      onChange={(e) => setEditEventFormData(prev => ({ ...prev, title: e.target.value }))}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select
                      value={editEventFormData.status}
                      onChange={(e) => setEditEventFormData(prev => ({ ...prev, status: e.target.value }))}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                  <div className="md:col-span-2 flex gap-4">
                    <button
                      type="submit"
                      className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
                    >
                      Update Event
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingEvent(null)}
                      className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="grid gap-4">
              {Array.isArray(events) && events.map((event) => (
                <div key={event.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{event.title}</h3>
                      
                      <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {new Date(event.start_date).toLocaleDateString()}
                        </div>
                        {event.location && (
                          <div className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {event.location.name}
                          </div>
                        )}
                        {event.attendees_count !== undefined && (
                          <div className="flex items-center">
                            <Users className="w-4 h-4 mr-1" />
                            {event.attendees_count} attendees
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 ml-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        event.status === 'published' ? 'bg-green-100 text-green-800' :
                        event.status === 'draft' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {event.status}
                      </span>
                      
                      <button
                        onClick={() => navigate(`/events/${event.id}`)}
                        className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                        title="View Event"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      
                      <button
                        onClick={() => handleEditEvent(event)}
                        className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                        title="Edit Event"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      
                      <button
                        onClick={() => handleDeleteEvent(event.id)}
                        className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                        title="Delete Event"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              
              {Array.isArray(events) && events.length === 0 && (
                <div className="text-center py-8">
                  <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">No events found. Create your first event to get started.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Venues Tab */}
        {activeTab === 'venues' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Venue Management</h2>
              <button
                onClick={() => navigate('/create-venue')}
                className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Venue
              </button>
            </div>

            {/* Edit Venue Form */}
            {editingVenue && (
              <div className="mb-6 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Edit Venue</h3>
                <form onSubmit={handleUpdateVenue} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input
                      type="text"
                      value={editVenueFormData.name}
                      onChange={(e) => setEditVenueFormData(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                    <select
                      value={editVenueFormData.type}
                      onChange={(e) => setEditVenueFormData(prev => ({ ...prev, type: e.target.value }))}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="restaurant">Restaurant</option>
                      <option value="bar">Bar</option>
                      <option value="club">Club</option>
                      <option value="cafe">Cafe</option>
                      <option value="hotel">Hotel</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <input
                      type="text"
                      value={editVenueFormData.address}
                      onChange={(e) => setEditVenueFormData(prev => ({ ...prev, address: e.target.value }))}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <input
                      type="text"
                      value={editVenueFormData.phone}
                      onChange={(e) => setEditVenueFormData(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      value={editVenueFormData.email}
                      onChange={(e) => setEditVenueFormData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
                    <input
                      type="url"
                      value={editVenueFormData.website}
                      onChange={(e) => setEditVenueFormData(prev => ({ ...prev, website: e.target.value }))}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select
                      value={editVenueFormData.status}
                      onChange={(e) => setEditVenueFormData(prev => ({ ...prev, status: e.target.value }))}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="active">Active</option>
                      <option value="pending">Pending</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                      value={editVenueFormData.description}
                      onChange={(e) => setEditVenueFormData(prev => ({ ...prev, description: e.target.value }))}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows={3}
                    />
                  </div>
                  <div className="md:col-span-2 flex gap-4">
                    <button
                      type="submit"
                      className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
                    >
                      Update Venue
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingVenue(null)}
                      className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="grid gap-4">
              {Array.isArray(venues) && venues.map((venue) => (
                <div key={venue.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{venue.name}</h3>
                      
                      <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-3">
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {venue.address || 'No address'}
                        </div>
                        {venue.phone && (
                          <div className="flex items-center">
                            <span className="w-4 h-4 mr-1">📞</span>
                            {venue.phone}
                          </div>
                        )}
                        {venue.email && (
                          <div className="flex items-center">
                            <span className="w-4 h-4 mr-1">✉️</span>
                            {venue.email}
                          </div>
                        )}
                      </div>

                      {venue.description && (
                        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{venue.description}</p>
                      )}
                    </div>

                    <div className="flex items-center space-x-2 ml-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        venue.status === 'active' ? 'bg-green-100 text-green-800' :
                        venue.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {venue.status}
                      </span>
                      
                      <button
                        onClick={() => navigate(`/venues/${venue.id}`)}
                        className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                        title="View Venue"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      
                      <button
                        onClick={() => handleEditVenue(venue)}
                        className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                        title="Edit Venue"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      
                      <button
                        onClick={() => handleDeleteVenue(venue.id)}
                        className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                        title="Delete Venue"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              
              {Array.isArray(venues) && venues.length === 0 && (
                <div className="text-center py-8">
                  <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">No venues found. Create your first venue to get started.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Articles Tab */}
        {activeTab === 'articles' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Article Management</h2>
              <button
                onClick={() => navigate('/create-article')}
                className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Article
              </button>
            </div>

            {/* Edit Article Form */}
            {editingArticle && (
              <div className="mb-6 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Edit Article</h3>
                <form onSubmit={handleUpdateArticle} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                    <input
                      type="text"
                      value={editArticleFormData.title}
                      onChange={(e) => setEditArticleFormData(prev => ({ ...prev, title: e.target.value }))}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select
                      value={editArticleFormData.status}
                      onChange={(e) => setEditArticleFormData(prev => ({ ...prev, status: e.target.value }))}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>
                  <div className="md:col-span-2 flex gap-4">
                    <button
                      type="submit"
                      className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
                    >
                      Update Article
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingArticle(null)}
                      className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="grid gap-4">
              {Array.isArray(articles) && articles.map((article) => (
                <div key={article.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{article.title}</h3>
                      
                      <div className="flex gap-4 text-sm text-gray-500">
                        <div>Created: {new Date(article.created_at).toLocaleDateString()}</div>
                        <div>Slug: /{article.slug}</div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 ml-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        article.status === 'published' ? 'bg-green-100 text-green-800' :
                        article.status === 'draft' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {article.status}
                      </span>
                      
                      <button
                        onClick={() => navigate(`/articles/${article.slug}`)}
                        className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                        title="View Article"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      
                      <button
                        onClick={() => handleEditArticle(article)}
                        className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                        title="Edit Article"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      
                      <button
                        onClick={() => handleDeleteArticle(article.id)}
                        className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                        title="Delete Article"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900">System Analytics</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">User Growth</p>
                    <p className="text-2xl font-bold text-gray-900">{Array.isArray(users) ? users.length : 0}</p>
                  </div>
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
                <div className="mt-4">
                  <div className="text-sm text-gray-500">
                    Verified: {Array.isArray(users) ? users.filter(u => u.isEmailVerified).length : 0} users
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Event Activity</p>
                    <p className="text-2xl font-bold text-gray-900">{Array.isArray(events) ? events.length : 0}</p>
                  </div>
                  <Calendar className="w-8 h-8 text-green-600" />
                </div>
                <div className="mt-4">
                  <div className="text-sm text-gray-500">
                    Published: {Array.isArray(events) ? events.filter(e => e.status === 'published').length : 0} events
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Venues</p>
                    <p className="text-2xl font-bold text-gray-900">{Array.isArray(venues) ? venues.length : 0}</p>
                  </div>
                  <MapPin className="w-8 h-8 text-indigo-600" />
                </div>
                <div className="mt-4">
                  <div className="text-sm text-gray-500">
                    Active: {Array.isArray(venues) ? venues.filter(v => v.status === 'active').length : 0} venues
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Content</p>
                    <p className="text-2xl font-bold text-gray-900">{Array.isArray(articles) ? articles.length : 0}</p>
                  </div>
                  <FileText className="w-8 h-8 text-purple-600" />
                </div>
                <div className="mt-4">
                  <div className="text-sm text-gray-500">
                    Published: {Array.isArray(articles) ? articles.filter(a => a.status === 'published').length : 0} articles
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">System Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">User Distribution</h4>
                  <div className="space-y-2">
                    {['USER', 'VENUE_OWNER', 'WRITER', 'ADMIN'].map(role => (
                      <div key={role} className="flex justify-between">
                        <span className="text-sm text-gray-600">{role}</span>
                        <span className="text-sm font-medium">{Array.isArray(users) ? users.filter(u => u.role === role).length : 0}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Recent Activity</h4>
                  <div className="text-sm text-gray-600">
                    <div>Latest user: {users[0]?.email || 'N/A'}</div>
                    <div>Latest event: {events[0]?.title || 'N/A'}</div>
                    <div>Latest article: {articles[0]?.title || 'N/A'}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
