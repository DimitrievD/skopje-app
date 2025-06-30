import React, { useState, useEffect } from 'react';
import { Star, MessageCircle, Edit, Trash2, User } from 'lucide-react';
import { VenueRating, VenueRatingsResponse } from '../../../shared/src/types/venue';
import { venueRatingsApi } from '../services/venueRatingsApi';
import { useNotifications } from './notifications/NotificationSystem';
import { LoadingSpinner, LoadingCard } from './ui/Loading';
import { ErrorDisplay } from './ui/ErrorDisplay';

interface VenueRatingsProps {
  venueId: number;
  currentUserId?: number;
  className?: string;
}

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  size?: 'sm' | 'md' | 'lg';
  readonly?: boolean;
  onChange?: (rating: number) => void;
}

const StarRating: React.FC<StarRatingProps> = ({ 
  rating, 
  maxRating = 5, 
  size = 'md', 
  readonly = true,
  onChange 
}) => {
  const [hover, setHover] = useState(0);
  
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  return (
    <div className="flex space-x-1">
      {[...Array(maxRating)].map((_, index) => {
        const starValue = index + 1;
        return (
          <Star
            key={index}
            className={`${sizeClasses[size]} ${
              starValue <= (hover || rating) 
                ? 'text-yellow-400 fill-yellow-400' 
                : 'text-gray-300'
            } ${!readonly ? 'cursor-pointer hover:text-yellow-400' : ''}`}
            onClick={() => !readonly && onChange?.(starValue)}
            onMouseEnter={() => !readonly && setHover(starValue)}
            onMouseLeave={() => !readonly && setHover(0)}
          />
        );
      })}
    </div>
  );
};

interface RatingStatsProps {
  averageRating: number;
  totalRatings: number;
  ratingDistribution: { [key: number]: number };
}

const RatingStats: React.FC<RatingStatsProps> = ({
  averageRating,
  totalRatings,
  ratingDistribution
}) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
      <div className="flex items-center space-x-4 mb-4">
        <div className="text-center">
          <div className="text-3xl font-bold text-gray-900">
            {averageRating.toFixed(1)}
          </div>
          <StarRating rating={Math.round(averageRating)} size="sm" />
          <div className="text-sm text-gray-600 mt-1">
            {totalRatings} review{totalRatings !== 1 ? 's' : ''}
          </div>
        </div>
        
        <div className="flex-1">
          {[5, 4, 3, 2, 1].map((rating) => {
            const count = ratingDistribution[rating] || 0;
            const percentage = totalRatings > 0 ? (count / totalRatings) * 100 : 0;
            
            return (
              <div key={rating} className="flex items-center space-x-2 mb-1">
                <span className="text-sm font-medium text-gray-700 w-8">
                  {rating}
                </span>
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-sm text-gray-600 w-8">{count}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

interface AddReviewFormProps {
  venueId: number;
  onReviewAdded: () => void;
  onCancel: () => void;
}

const AddReviewForm: React.FC<AddReviewFormProps> = ({
  venueId,
  onReviewAdded,
  onCancel
}) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addNotification } = useNotifications();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (rating === 0) {
      addNotification('error', 'Please select a rating');
      return;
    }

    setIsSubmitting(true);
    try {
      await venueRatingsApi.createVenueRating(venueId, {
        venueId,
        rating,
        comment: comment.trim() || undefined,
        isAnonymous
      });
      
      addNotification('success', 'Review added successfully');
      onReviewAdded();
    } catch (error) {
      console.error('Error adding review:', error);
      addNotification('error', 'Failed to add review');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Add Your Review</h3>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Rating *
        </label>
        <StarRating 
          rating={rating} 
          readonly={false} 
          onChange={setRating}
          size="lg"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Comment (optional)
        </label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your experience..."
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div className="mb-6">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={isAnonymous}
            onChange={(e) => setIsAnonymous(e.target.checked)}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <span className="ml-2 text-sm text-gray-700">Post anonymously</span>
        </label>
      </div>

      <div className="flex space-x-3">
        <button
          type="submit"
          disabled={isSubmitting || rating === 0}
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isSubmitting ? (
            <LoadingSpinner size="sm" color="white" />
          ) : (
            'Submit Review'
          )}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

interface RatingItemProps {
  rating: VenueRating;
  currentUserId?: number;
  onEdit?: (rating: VenueRating) => void;
  onDelete?: (ratingId: number) => void;
}

const RatingItem: React.FC<RatingItemProps> = ({
  rating,
  currentUserId,
  onEdit,
  onDelete
}) => {
  const isOwner = currentUserId === rating.userId;
  const displayName = rating.isAnonymous 
    ? 'Anonymous' 
    : rating.user?.username || `${rating.user?.firstName || ''} ${rating.user?.lastName || ''}`.trim() || 'User';

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mb-4">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-gray-600" />
          </div>
          <div>
            <div className="font-medium text-gray-900">{displayName}</div>
            <div className="text-sm text-gray-500">{formatDate(rating.createdAt)}</div>
          </div>
        </div>
        
        {isOwner && (
          <div className="flex space-x-2">
            <button
              onClick={() => onEdit?.(rating)}
              className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
              title="Edit review"
            >
              <Edit className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete?.(rating.id)}
              className="p-1 text-gray-400 hover:text-red-600 transition-colors"
              title="Delete review"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      <div className="mb-3">
        <StarRating rating={rating.rating} size="sm" />
      </div>

      {rating.comment && (
        <p className="text-gray-700 leading-relaxed">{rating.comment}</p>
      )}
    </div>
  );
};

const VenueRatings: React.FC<VenueRatingsProps> = ({
  venueId,
  currentUserId,
  className = ''
}) => {
  const [ratingsData, setRatingsData] = useState<VenueRatingsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [page, setPage] = useState(1);
  const { addNotification } = useNotifications();

  const fetchRatings = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await venueRatingsApi.getVenueRatings(venueId, page);
      setRatingsData(data);
    } catch (err) {
      console.error('Error fetching ratings:', err);
      setError('Failed to load reviews');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadRatings = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await venueRatingsApi.getVenueRatings(venueId, page);
        setRatingsData(data);
      } catch (err) {
        console.error('Error fetching ratings:', err);
        setError('Failed to load reviews');
      } finally {
        setLoading(false);
      }
    };
    
    loadRatings();
  }, [venueId, page]);

  const handleReviewAdded = () => {
    setShowAddForm(false);
    setPage(1);
    fetchRatings();
  };

  const handleDeleteRating = async (ratingId: number) => {
    if (!window.confirm('Are you sure you want to delete this review?')) {
      return;
    }

    try {
      await venueRatingsApi.deleteVenueRating(venueId, ratingId);
      addNotification('success', 'Review deleted successfully');
      fetchRatings();
    } catch (error) {
      console.error('Error deleting rating:', error);
      addNotification('error', 'Failed to delete review');
    }
  };

  if (loading) {
    return <LoadingCard message="Loading reviews..." className={className} />;
  }

  if (error) {
    return (
      <ErrorDisplay 
        message={error}
        onRetry={fetchRatings}
        showRetry={true}
        className={className}
      />
    );
  }

  if (!ratingsData) {
    return null;
  }

  return (
    <div className={className}>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Reviews & Ratings</h2>
        {currentUserId && !showAddForm && (
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            Write Review
          </button>
        )}
      </div>

      <RatingStats 
        averageRating={ratingsData.averageRating}
        totalRatings={ratingsData.total}
        ratingDistribution={ratingsData.ratingDistribution}
      />

      {showAddForm && (
        <AddReviewForm
          venueId={venueId}
          onReviewAdded={handleReviewAdded}
          onCancel={() => setShowAddForm(false)}
        />
      )}

      <div className="space-y-4">
        {ratingsData.ratings.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <MessageCircle className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p className="text-lg">No reviews yet</p>
            <p className="text-sm">Be the first to share your experience!</p>
          </div>
        ) : (
          ratingsData.ratings.map((rating) => (
            <RatingItem
              key={rating.id}
              rating={rating}
              currentUserId={currentUserId}
              onDelete={handleDeleteRating}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default VenueRatings;
