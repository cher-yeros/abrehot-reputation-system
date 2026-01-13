// Dummy data for the magazine platform

export interface Article {
  id: string;
  title: string;
  content: string;
  category: string;
  image: string;
  authorId: string;
  authorName: string;
  status: 'submitted' | 'needs-edits' | 'published';
  views: number;
  likes: number;
  shares: number;
  publishedAt?: string;
  submittedAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  bio: string;
  avatar: string;
  socialLinks: {
    twitter?: string;
    linkedin?: string;
    website?: string;
  };
  points: number;
  role: 'contributor' | 'reader' | 'both';
  badges: string[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export interface Game {
  id: string;
  name: string;
  description: string;
  points: number;
  type: 'puzzle' | 'quiz' | 'literary-challenge';
}

// Dummy Articles
export const articles: Article[] = [
  {
    id: '1',
    title: 'The Future of Digital Publishing',
    content: 'Exploring how technology is reshaping the magazine industry...',
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800',
    authorId: 'user1',
    authorName: 'Sarah Johnson',
    status: 'published',
    views: 1250,
    likes: 89,
    shares: 23,
    publishedAt: '2024-01-15',
    submittedAt: '2024-01-10',
  },
  {
    id: '2',
    title: 'Literary Trends in 2024',
    content: 'A comprehensive look at emerging literary movements...',
    category: 'Literature',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800',
    authorId: 'user2',
    authorName: 'Michael Chen',
    status: 'published',
    views: 980,
    likes: 67,
    shares: 15,
    publishedAt: '2024-01-20',
    submittedAt: '2024-01-18',
  },
  {
    id: '3',
    title: 'The Art of Storytelling',
    content: 'How to craft compelling narratives that captivate readers...',
    category: 'Writing',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800',
    authorId: 'user1',
    authorName: 'Sarah Johnson',
    status: 'needs-edits',
    views: 0,
    likes: 0,
    shares: 0,
    submittedAt: '2024-01-25',
  },
  {
    id: '4',
    title: 'Cultural Perspectives on Modern Fiction',
    content: 'Examining diverse voices in contemporary literature...',
    category: 'Culture',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800',
    authorId: 'user3',
    authorName: 'Emma Davis',
    status: 'submitted',
    views: 0,
    likes: 0,
    shares: 0,
    submittedAt: '2024-01-28',
  },
];

// Dummy Users
export const users: User[] = [
  {
    id: 'user1',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    bio: 'Award-winning journalist and author with 10+ years of experience in digital media.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    socialLinks: {
      twitter: '@sarahjohnson',
      linkedin: 'sarah-johnson',
      website: 'sarahjohnson.com',
    },
    points: 2450,
    role: 'contributor',
    badges: ['badge1', 'badge2', 'badge4'],
  },
  {
    id: 'user2',
    name: 'Michael Chen',
    email: 'michael@example.com',
    bio: 'Literary critic and book reviewer passionate about contemporary fiction.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    socialLinks: {
      twitter: '@michaelchen',
      website: 'michaelchenreviews.com',
    },
    points: 1890,
    role: 'contributor',
    badges: ['badge1', 'badge3'],
  },
  {
    id: 'user3',
    name: 'Emma Davis',
    email: 'emma@example.com',
    bio: 'Freelance writer exploring culture, identity, and modern storytelling.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
    socialLinks: {
      twitter: '@emmadavis',
      linkedin: 'emma-davis',
    },
    points: 1200,
    role: 'both',
    badges: ['badge2'],
  },
  {
    id: 'user4',
    name: 'David Wilson',
    email: 'david@example.com',
    bio: 'Avid reader and book enthusiast.',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    socialLinks: {},
    points: 850,
    role: 'reader',
    badges: ['badge5'],
  },
];

// Dummy Badges
export const badges: Badge[] = [
  {
    id: 'badge1',
    name: 'First Article',
    description: 'Published your first article',
    icon: '📝',
    color: 'bg-blue-500',
  },
  {
    id: 'badge2',
    name: 'Top Contributor',
    description: 'Reached top 10 contributors',
    icon: '⭐',
    color: 'bg-yellow-500',
  },
  {
    id: 'badge3',
    name: '1000 Views',
    description: 'Article reached 1000 views',
    icon: '👁️',
    color: 'bg-green-500',
  },
  {
    id: 'badge4',
    name: 'Editor\'s Choice',
    description: 'Article selected by editors',
    icon: '🏆',
    color: 'bg-purple-500',
  },
  {
    id: 'badge5',
    name: 'Bookworm',
    description: 'Read 50 articles',
    icon: '📚',
    color: 'bg-orange-500',
  },
  {
    id: 'badge6',
    name: 'Game Master',
    description: 'Completed all games',
    icon: '🎮',
    color: 'bg-pink-500',
  },
];

// Dummy Games
export const games: Game[] = [
  {
    id: 'game1',
    name: 'Literary Puzzle',
    description: 'Solve word puzzles related to famous literature',
    points: 50,
    type: 'puzzle',
  },
  {
    id: 'game2',
    name: 'Author Quiz',
    description: 'Test your knowledge of famous authors',
    points: 75,
    type: 'quiz',
  },
  {
    id: 'game3',
    name: 'Story Challenge',
    description: 'Complete creative writing challenges',
    points: 100,
    type: 'literary-challenge',
  },
];

// Get featured articles (published articles sorted by views)
export const getFeaturedArticles = (): Article[] => {
  return articles
    .filter((article) => article.status === 'published')
    .sort((a, b) => b.views - a.views)
    .slice(0, 3);
};

// Get top contributors (sorted by points)
export const getTopContributors = (): User[] => {
  return users
    .filter((user) => user.role === 'contributor' || user.role === 'both')
    .sort((a, b) => b.points - a.points)
    .slice(0, 5);
};

// Get top readers (sorted by points, role is reader or both)
export const getTopReaders = (): User[] => {
  return users
    .filter((user) => user.role === 'reader' || user.role === 'both')
    .sort((a, b) => b.points - a.points)
    .slice(0, 5);
};

// Get user by ID
export const getUserById = (id: string): User | undefined => {
  return users.find((user) => user.id === id);
};

// Get articles by author
export const getArticlesByAuthor = (authorId: string): Article[] => {
  return articles.filter((article) => article.authorId === authorId);
};

// Get badge by ID
export const getBadgeById = (id: string): Badge | undefined => {
  return badges.find((badge) => badge.id === id);
};
