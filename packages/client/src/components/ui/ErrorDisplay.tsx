import React from 'react';
import { AlertCircle, RefreshCw, Home, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ErrorDisplayProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  showRetry?: boolean;
  showHomeButton?: boolean;
  showBackButton?: boolean;
  className?: string;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({
  title = 'Something went wrong',
  message = 'An unexpected error occurred. Please try again.',
  onRetry,
  showRetry = true,
  showHomeButton = true,
  showBackButton = false,
  className = ''
}) => {
  const navigate = useNavigate();

  return (
    <div className={`text-center py-12 px-4 ${className}`}>
      <div className="max-w-md mx-auto">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertCircle className="w-8 h-8 text-red-600" />
        </div>
        
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {title}
        </h3>
        
        <p className="text-gray-600 mb-6">
          {message}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {showRetry && onRetry && (
            <button
              onClick={onRetry}
              className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Try Again
            </button>
          )}
          
          {showBackButton && (
            <button
              onClick={() => navigate(-1)}
              className="flex items-center justify-center px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Go Back
            </button>
          )}
          
          {showHomeButton && (
            <button
              onClick={() => navigate('/')}
              className="flex items-center justify-center px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              <Home className="w-4 h-4 mr-2" />
              Go Home
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

interface ErrorPageProps extends ErrorDisplayProps {
  fullScreen?: boolean;
}

export const ErrorPage: React.FC<ErrorPageProps> = ({
  fullScreen = true,
  ...props
}) => {
  if (fullScreen) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <ErrorDisplay {...props} />
      </div>
    );
  }
  
  return <ErrorDisplay {...props} />;
};

interface ErrorCardProps extends ErrorDisplayProps {
  compact?: boolean;
}

export const ErrorCard: React.FC<ErrorCardProps> = ({
  compact = false,
  className = '',
  ...props
}) => {
  return (
    <div className={`bg-white rounded-lg shadow-sm border border-red-200 ${compact ? 'p-4' : 'p-6'} ${className}`}>
      <ErrorDisplay 
        {...props}
        className={compact ? 'py-2' : 'py-4'}
        showHomeButton={!compact}
        showBackButton={!compact}
      />
    </div>
  );
};

// Error boundary component
interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error?: Error; resetError: () => void }>;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    this.props.onError?.(error, errorInfo);
  }

  resetError = () => {
    this.setState({ hasError: false, error: undefined });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        const FallbackComponent = this.props.fallback;
        return <FallbackComponent error={this.state.error} resetError={this.resetError} />;
      }
      
      return (
        <ErrorPage
          title="Application Error"
          message="Something unexpected happened. Please refresh the page or try again later."
          onRetry={this.resetError}
          showRetry={true}
        />
      );
    }

    return this.props.children;
  }
}

// Network error component
interface NetworkErrorProps {
  onRetry?: () => void;
  className?: string;
}

export const NetworkError: React.FC<NetworkErrorProps> = ({ onRetry, className }) => {
  return (
    <ErrorDisplay
      title="Network Error"
      message="Unable to connect to the server. Please check your internet connection and try again."
      onRetry={onRetry}
      showRetry={!!onRetry}
      className={className}
    />
  );
};

// 404 Not Found component
interface NotFoundProps {
  title?: string;
  message?: string;
  className?: string;
}

export const NotFound: React.FC<NotFoundProps> = ({
  title = "Page Not Found",
  message = "The page you're looking for doesn't exist or has been moved.",
  className
}) => {
  return (
    <ErrorDisplay
      title={title}
      message={message}
      showRetry={false}
      showBackButton={true}
      className={className}
    />
  );
};

// Unauthorized access component
interface UnauthorizedProps {
  message?: string;
  className?: string;
}

export const Unauthorized: React.FC<UnauthorizedProps> = ({
  message = "You don't have permission to access this resource. Please log in or contact an administrator.",
  className
}) => {
  const navigate = useNavigate();
  
  return (
    <div className={`text-center py-12 px-4 ${className}`}>
      <div className="max-w-md mx-auto">
        <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertCircle className="w-8 h-8 text-yellow-600" />
        </div>
        
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Access Denied
        </h3>
        
        <p className="text-gray-600 mb-6">
          {message}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => navigate('/login')}
            className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Sign In
          </button>
          
          <button
            onClick={() => navigate('/')}
            className="flex items-center justify-center px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            <Home className="w-4 h-4 mr-2" />
            Go Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default ErrorDisplay;
