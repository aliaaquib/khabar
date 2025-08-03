import { TStory } from '../types/story';

// Rate limiting configuration for mock data
const RATE_LIMIT = {
  WINDOW_MS: 15 * 60 * 1000, // 15 minutes
  MAX_REQUESTS: 100, // Max requests per windowMs
};

// In-memory rate limit store (in production, use Redis or similar)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

// Check rate limit for a given IP or identifier
const checkRateLimit = (identifier: string): { isAllowed: boolean; remaining: number; resetTime: number } => {
  const now = Date.now();
  const clientData = rateLimitStore.get(identifier);

  // If client has no record or window has passed, reset the count
  if (!clientData || now > clientData.resetTime) {
    rateLimitStore.set(identifier, {
      count: 1,
      resetTime: now + RATE_LIMIT.WINDOW_MS,
    });
    return { isAllowed: true, remaining: RATE_LIMIT.MAX_REQUESTS - 1, resetTime: now + RATE_LIMIT.WINDOW_MS };
  }

  // If under the limit, increment the count
  if (clientData.count < RATE_LIMIT.MAX_REQUESTS) {
    clientData.count += 1;
    rateLimitStore.set(identifier, clientData);
    return { isAllowed: true, remaining: RATE_LIMIT.MAX_REQUESTS - clientData.count, resetTime: clientData.resetTime };
  }

  // Over the limit
  return { isAllowed: false, remaining: 0, resetTime: clientData.resetTime };
};

// Initialize rate limiting
const initRateLimit = () => {
  // This function is called to initialize rate limiting
  // For mock data, we're using a simple in-memory store
  return {
    windowMs: RATE_LIMIT.WINDOW_MS,
    max: RATE_LIMIT.MAX_REQUESTS,
    checkRateLimit,
  };
};

// Mock data that matches the TStory interface
const mockStories: TStory[] = [
  {
    id: '1',
    title: 'Global Tech Summit 2023: Key Takeaways',
    summary: 'The annual tech summit brought together industry leaders to discuss the future of technology and innovation. Major announcements included advancements in AI and sustainable tech solutions.',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    publisher: 'Tech Today',
    timestamp: '2 hours ago',
    category: 'technology'
  },
  {
    id: '2',
    title: 'New Economic Policy Changes Explained',
    summary: 'The government has announced sweeping changes to economic policies aimed at boosting growth and stabilizing markets. Analysts weigh in on the potential impacts.',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    publisher: 'Finance Daily',
    timestamp: '5 hours ago',
    category: 'finance'
  },
  {
    id: '3',
    title: 'Major Sports League Championship Results',
    summary: 'In a stunning upset, the underdogs took home the championship title in last night\'s game. Relive the key moments and what this means for the season.',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195037?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1593&q=80',
    publisher: 'Sports Network',
    timestamp: '1 day ago',
    category: 'sports'
  },
  {
    id: '4',
    title: 'Award-Winning Film Director Announces New Project',
    summary: 'The acclaimed director revealed details about their upcoming film, featuring an all-star cast and groundbreaking visual effects.',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    publisher: 'Entertainment Weekly',
    timestamp: '3 hours ago',
    category: 'culture'
  },
  {
    id: '5',
    title: 'New Study Reveals Benefits of Mediterranean Diet',
    summary: 'Research confirms significant health benefits associated with the Mediterranean diet, including reduced risk of heart disease and improved cognitive function.',
    image: 'https://images.unsplash.com/photo-1541015403280-8cdf38afb00f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80',
    publisher: 'Health & Wellness',
    timestamp: '1 day ago',
    category: 'health'
  }
];

class NewsApiService {
  private baseUrl: string = 'https://newsapi.org/v2';
  private apiKey: string | undefined = process.env.NEWS_API_KEY;
  
  constructor() {
    // Initialize rate limiting
    const rateLimit = initRateLimit();
    console.log(`Rate limiting initialized: ${rateLimit.max} requests per ${rateLimit.windowMs / 60000} minutes`);
  }
  
  // Get top headlines (mocked for now)
  async getTopHeadlines(params: {
    country?: string;
    category?: string;
    pageSize?: number;
    page?: number;
  } = {}): Promise<{ articles: TStory[] }> {
    // Check rate limit for this request
    const rateLimit = checkRateLimit('client-ip'); // In a real app, use the actual client IP
    if (!rateLimit.isAllowed) {
      console.warn(`Rate limit exceeded. Try again in ${Math.ceil((rateLimit.resetTime - Date.now()) / 1000)} seconds`);
      // In a real implementation, you might want to throw an error here
      // For now, we'll return empty results when rate limited
      return { articles: [] };
    }

    console.log(`Rate limit: ${rateLimit.remaining} requests remaining until reset`);
    
    // In a real implementation, this would make an API call to newsapi.org
    // For now, we'll return mock data filtered by category if provided
    const { category, pageSize = 20, page = 1 } = params;
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Filter by category if provided
    let results = [...mockStories];
    if (category) {
      results = results.filter(story => 
        story.category.toLowerCase() === category.toLowerCase()
      );
    }
    
    // Simple pagination
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const paginatedResults = results.slice(start, end);
    
    return {
      articles: paginatedResults,
    };
  }

  /**
   * Fetches trending stories
   */
  async getTrendingStories(): Promise<TStory[]> {
    // In a real implementation, this would be an API call
    // For now, we'll return mock data
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockStories);
      }, 500); // Simulate network delay
    });
  }

  /**
   * Fetches stories by category
   */
  async getStoriesByCategory(category: string): Promise<TStory[]> {
    // In a real implementation, this would filter by category
    return new Promise((resolve) => {
      setTimeout(() => {
        const filtered = mockStories.filter(story => 
          story.category.toLowerCase() === category.toLowerCase()
        );
        resolve(filtered.length > 0 ? filtered : mockStories);
      }, 500);
    });
  }

  /**
   * Searches for stories by query
   */
  async searchStories(query: string): Promise<TStory[]> {
    // In a real implementation, this would search the API
    return new Promise((resolve) => {
      setTimeout(() => {
        const results = mockStories.filter(story => 
          story.title.toLowerCase().includes(query.toLowerCase()) ||
          story.summary.toLowerCase().includes(query.toLowerCase())
        );
        resolve(results.length > 0 ? results : mockStories);
      }, 500);
    });
  }

  /**
   * Gets a single story by ID
   */
  async getStoryById(id: string): Promise<TStory | undefined> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockStories.find(story => story.id === id));
      }, 300);
    });
  }
}

export default new NewsApiService();
