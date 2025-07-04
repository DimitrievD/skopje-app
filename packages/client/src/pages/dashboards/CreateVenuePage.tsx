import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../AuthContext';
import { MapPin, ArrowLeft, Save, AlertCircle } from 'lucide-react';

interface VenueFormData {
  name: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  websiteUrl: string;
  openingHours: string;
  latitude: number | null;
  longitude: number | null;
  categoryId: number;
  ownerId: number;
}

interface User {
  id: number;
  email: string;
  firstName?: string;
  lastName?: string;
}

interface Category {
  id: number;
  name: string;
  type: string;
}

export default function CreateVenuePage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [formData, setFormData] = useState<VenueFormData>({
    name: '',
    description: '',
    address: '',
    phone: '',
    email: '',
    websiteUrl: '',
    openingHours: '',
    latitude: null,
    longitude: null,
    categoryId: 0,
    ownerId: 0
  });
  
  const [users, setUsers] = useState<User[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (!user || !['ADMIN', 'admin'].includes(user.role)) {
      navigate('/unauthorized');
      return;
    }
    
    fetchInitialData();
  }, [user, navigate]);

  const fetchInitialData = async () => {
    try {
      const token = localStorage.getItem('auth_token');
      const headers: Record<string, string> = {};
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      
      // Fetch users and categories in parallel
      const [usersRes, categoriesRes] = await Promise.all([
        fetch('/api/v1/admin/users', {
          headers,
          credentials: 'include'
        }),
        fetch('/api/v1/categories', {
          headers,
          credentials: 'include'
        })
      ]);

      if (usersRes.ok) {
        const usersData = await usersRes.json();
        const userData = usersData.data?.users || usersData.data || usersData || [];
        setUsers(Array.isArray(userData) ? userData : []);
      }

      if (categoriesRes.ok) {
        const categoriesData = await categoriesRes.json();
        const categoryList = categoriesData.data || categoriesData || [];
        // Filter to only show venue categories
        const venueCategories = categoryList.filter((cat: Category) => cat.type === 'VENUE');
        setCategories(venueCategories);
      }
    } catch (error) {
      console.error('Error fetching initial data:', error);
      setError('Failed to load form data');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'ownerId' || name === 'categoryId' ? parseInt(value) : 
              name === 'latitude' || name === 'longitude' ? (value ? parseFloat(value) : null) : 
              value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const token = localStorage.getItem('auth_token');
      const headers: Record<string, string> = {
        'Content-Type': 'application/json'
      };
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      // First, create a location if address is provided
      let locationId: number | undefined;
      
      if (formData.address && formData.latitude && formData.longitude) {
        const locationData = {
          name: formData.name, // Use venue name as location name
          address: formData.address,
          latitude: formData.latitude,
          longitude: formData.longitude
        };

        const locationResponse = await fetch('/api/v1/admin/locations', {
          method: 'POST',
          headers,
          credentials: 'include',
          body: JSON.stringify(locationData)
        });

        if (!locationResponse.ok) {
          const locationError = await locationResponse.json();
          throw new Error(locationError.error || 'Failed to create location');
        }

        const locationResult = await locationResponse.json();
        locationId = locationResult.data.id;
      }

      // Now create the venue
      const venueData = {
        name: formData.name,
        description: formData.description,
        phone: formData.phone,
        email: formData.email,
        websiteUrl: formData.websiteUrl,
        openingHours: formData.openingHours,
        categoryId: formData.categoryId,
        ownerId: formData.ownerId,
        locationId: locationId
      };

      const venueResponse = await fetch('/api/v1/admin/venues', {
        method: 'POST',
        headers,
        credentials: 'include',
        body: JSON.stringify(venueData)
      });

      if (!venueResponse.ok) {
        throw new Error('Failed to create venue');
      }

      setSuccess('Venue created successfully!');
      setTimeout(() => {
        navigate('/admin');
      }, 2000);

    } catch (error) {
      console.error('Error creating venue:', error);
      setError(error instanceof Error ? error.message : 'Failed to create venue');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/admin')}
            className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Admin Dashboard
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Create New Venue</h1>
          <p className="text-gray-600 mt-2">Add a new venue to the platform</p>
        </div>

        {/* Messages */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md flex items-center">
            <AlertCircle className="w-5 h-5 text-red-400 mr-3" />
            <span className="text-red-800">{error}</span>
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-md flex items-center">
            <div className="w-5 h-5 text-green-400 mr-3">✓</div>
            <span className="text-green-800">{success}</span>
          </div>
        )}

        {/* Form */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Basic Information */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Basic Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Venue Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter venue name"
                  />
                </div>

                <div>
                  <label htmlFor="ownerId" className="block text-sm font-medium text-gray-700 mb-2">
                    Owner *
                  </label>
                  <select
                    id="ownerId"
                    name="ownerId"
                    required
                    value={formData.ownerId}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value={0}>Select an owner</option>
                    {users.map(user => (
                      <option key={user.id} value={user.id}>
                        {user.firstName && user.lastName 
                          ? `${user.firstName} ${user.lastName} (${user.email})`
                          : user.email}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="categoryId" className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    id="categoryId"
                    name="categoryId"
                    required
                    value={formData.categoryId}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select a category</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter phone number"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter email address"
                  />
                </div>

                <div>
                  <label htmlFor="websiteUrl" className="block text-sm font-medium text-gray-700 mb-2">
                    Website URL
                  </label>
                  <input
                    type="url"
                    id="websiteUrl"
                    name="websiteUrl"
                    value={formData.websiteUrl}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="https://example.com"
                  />
                </div>
              </div>

              <div className="mt-6">
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter venue description"
                />
              </div>

              <div className="mt-6">
                <label htmlFor="openingHours" className="block text-sm font-medium text-gray-700 mb-2">
                  Opening Hours
                </label>
                <input
                  type="text"
                  id="openingHours"
                  name="openingHours"
                  value={formData.openingHours}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g. Mon-Fri: 9:00-18:00, Sat-Sun: 10:00-16:00"
                />
              </div>
            </div>

            {/* Location Information */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                <MapPin className="w-5 h-5 mr-2" />
                Location Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-3">
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                    Address *
                  </label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    required
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter full address"
                  />
                </div>

                <div>
                  <label htmlFor="latitude" className="block text-sm font-medium text-gray-700 mb-2">
                    Latitude *
                  </label>
                  <input
                    type="number"
                    step="any"
                    id="latitude"
                    name="latitude"
                    required
                    value={formData.latitude || ''}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="41.9973"
                  />
                </div>

                <div>
                  <label htmlFor="longitude" className="block text-sm font-medium text-gray-700 mb-2">
                    Longitude *
                  </label>
                  <input
                    type="number"
                    step="any"
                    id="longitude"
                    name="longitude"
                    required
                    value={formData.longitude || ''}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="21.4267"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={() => navigate('/admin')}
                className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Creating...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Create Venue
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
