import { Router } from 'express';
import authRoutes from './authRoutes';
import eventRoutes from './eventRoutes';
import locationRoutes from './locationRoutes';
import homePageRoutes from './homePageRoutes';
import trackingRoutes from './trackingRoutes';
import healthRoutes from './healthRoutes';
import seeAndDoRoutes from './seeAndDoRoutes';
import articleRoutes from './articleRoutes';

const router = Router();

// Mount routes
router.use('/auth', authRoutes);
router.use('/events', eventRoutes);
router.use('/locations', locationRoutes);
router.use('/articles', articleRoutes);
router.use('/homepage', homePageRoutes);
router.use('/track', trackingRoutes);

// See and Do routes for attractions, events, and activities
router.use('/', seeAndDoRoutes);

// Health check routes
router.use('/', healthRoutes);

// Add missing frontend API routes that map to existing homepage functionality
// These are the routes that the frontend components are actually calling

// Hero content route
router.get('/hero-content', async (req, res) => {
  try {
    const { HomePageService } = await import('../services/homePageService');
    const { ArticleService } = await import('../services/articleService');
    
    // Get hero cards for the featured grid
    const heroCards = await HomePageService.getHeroCards();
    
    // Get some featured articles for additional grid items
    const articles = await ArticleService.getFeaturedArticles(3);
    
    // Create the expected response structure
    const heroContent = {
      mainBanner: {
        id: 1,
        title: "Discover Skopje",
        imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        summary: "Experience the vibrant culture, rich history, and modern attractions of Macedonia's capital city",
        linkUrl: "/discover"
      },
      featuredGrid: [
        // Convert hero cards to featured grid items
        ...heroCards.slice(0, 2).map(card => ({
          id: card.id,
          title: card.title,
          imageUrl: card.image_url || 'https://placehold.co/200x150/667eea/ffffff?text=Featured',
          category: "Featured",
          linkUrl: card.link || "#"
        })),
        // Add articles as featured grid items
        ...articles.slice(0, 2).map(article => ({
          id: article.id + 1000, // Avoid ID conflicts
          title: article.title,
          imageUrl: article.imageUrl,
          category: "Guide",
          linkUrl: `/articles/${article.slug}`
        }))
      ]
    };
    
    return res.json(heroContent);
  } catch (error) {
    console.error('Error in hero-content route:', error);
    return res.status(500).json({ message: 'Server error' });
  }
});

// Weekend events route
router.get('/events/weekend', async (req, res) => {
  try {
    const { HomePageController } = await import('../controllers/homePageController');
    return HomePageController.getWeekendEvents(req, res);
  } catch (error) {
    console.error('Error in weekend events route:', error);
    return res.status(500).json({ message: 'Server error' });
  }
});

// Content grid routes - map to articles service
router.get('/content-grid/:type', async (req, res) => {
  try {
    const { ArticleService } = await import('../services/articleService');
    const type = req.params.type;
    const limit = parseInt(req.query.limit as string) || 6;
    
    // Get articles and format them for content grid
    const articles = await ArticleService.getFeaturedArticles(limit);
    
    // Transform to match frontend expectations
    const contentGrid = articles.map(article => ({
      id: article.id,
      title: article.title,
      excerpt: article.excerpt || 'Discover more about this topic...',
      imageUrl: article.imageUrl || 'https://placehold.co/400x300/667eea/ffffff?text=Article',
      linkUrl: `/articles/${article.slug}`,
      category: type,
      publishedDate: new Date().toISOString(),
      readTime: '5 min read'
    }));
    
    return res.json(contentGrid);
  } catch (error) {
    console.error(`Error in content-grid/${req.params.type} route:`, error);
    return res.status(500).json({ message: 'Server error' });
  }
});

// Agenda upcoming events route
router.get('/agenda/upcoming', async (req, res) => {
  try {
    const { HomePageService } = await import('../services/homePageService');
    const events = await HomePageService.getFeaturedEvents(6);
    
    // Transform events to match frontend expectations
    const transformedEvents = events.map(event => ({
      id: event.id,
      title: event.name,
      imageUrl: event.image_url || 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: event.categories && event.categories.length > 0 ? event.categories[0].name : 'Event',
      startDate: event.start_date,
      endDate: event.end_date,
      isFree: event.price === 0,
      linkUrl: event.website_url || `/events/${event.id}`
    }));
    
    return res.json(transformedEvents);
  } catch (error) {
    console.error('Error in agenda/upcoming route:', error);
    return res.status(500).json({ message: 'Server error' });
  }
});

export default router;
