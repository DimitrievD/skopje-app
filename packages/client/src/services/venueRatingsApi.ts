import { api } from '../lib/api';
import { VenueRating, CreateVenueRatingRequest, UpdateVenueRatingRequest, VenueRatingsResponse } from '../../../shared/src/types/venue';

export const venueRatingsApi = {
  // Get all ratings for a venue
  getVenueRatings: async (venueId: number, page = 1, limit = 10): Promise<VenueRatingsResponse> => {
    const response = await api.get(`/venues/${venueId}/ratings`, {
      params: { page, limit }
    });
    return response.data;
  },

  // Create a new rating
  createVenueRating: async (venueId: number, rating: CreateVenueRatingRequest): Promise<VenueRating> => {
    const response = await api.post(`/venues/${venueId}/ratings`, rating);
    return response.data;
  },

  // Update an existing rating
  updateVenueRating: async (venueId: number, ratingId: number, rating: UpdateVenueRatingRequest): Promise<VenueRating> => {
    const response = await api.put(`/venues/${venueId}/ratings/${ratingId}`, rating);
    return response.data;
  },

  // Delete a rating
  deleteVenueRating: async (venueId: number, ratingId: number): Promise<void> => {
    await api.delete(`/venues/${venueId}/ratings/${ratingId}`);
  }
};
