import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  timestamp: Date;
  replies?: Comment[];
}

export interface Post {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  images?: string[];
  videos?: string[];
  category: string;
  tags: string[];
  likes: number;
  comments: Comment[];
  shares: number;
  timestamp: Date;
  isLiked: boolean;
  isBookmarked: boolean;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorAvatar?: string;
  category: string;
  tags: string[];
  featuredImage?: string;
  readTime: number;
  likes: number;
  views: number;
  timestamp: Date;
  relatedArticles?: string[];
}

interface KnowledgeState {
  posts: Post[];
  articles: Article[];
  trending: string[];
  loading: boolean;
  error: string | null;
  currentView: 'feed' | 'article' | 'profile';
  selectedArticle: Article | null;
}

const initialState: KnowledgeState = {
  posts: [],
  articles: [],
  trending: [],
  loading: false,
  error: null,
  currentView: 'feed',
  selectedArticle: null,
};

const knowledgeSlice = createSlice({
  name: 'knowledge',
  initialState,
  reducers: {
    setPosts: (state, action: PayloadAction<Post[]>) => {
      state.posts = action.payload;
    },
    addPost: (state, action: PayloadAction<Post>) => {
      state.posts.unshift(action.payload);
    },
    updatePost: (state, action: PayloadAction<Post>) => {
      const index = state.posts.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state.posts[index] = action.payload;
      }
    },
    likePost: (state, action: PayloadAction<string>) => {
      const post = state.posts.find(p => p.id === action.payload);
      if (post) {
        post.isLiked = !post.isLiked;
        post.likes += post.isLiked ? 1 : -1;
      }
    },
    bookmarkPost: (state, action: PayloadAction<string>) => {
      const post = state.posts.find(p => p.id === action.payload);
      if (post) {
        post.isBookmarked = !post.isBookmarked;
      }
    },
    addComment: (state, action: PayloadAction<{ postId: string; comment: Comment }>) => {
      const post = state.posts.find(p => p.id === action.payload.postId);
      if (post) {
        post.comments.push(action.payload.comment);
      }
    },
    setArticles: (state, action: PayloadAction<Article[]>) => {
      state.articles = action.payload;
    },
    setSelectedArticle: (state, action: PayloadAction<Article | null>) => {
      state.selectedArticle = action.payload;
    },
    setTrending: (state, action: PayloadAction<string[]>) => {
      state.trending = action.payload;
    },
    setCurrentView: (state, action: PayloadAction<'feed' | 'article' | 'profile'>) => {
      state.currentView = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setPosts,
  addPost,
  updatePost,
  likePost,
  bookmarkPost,
  addComment,
  setArticles,
  setSelectedArticle,
  setTrending,
  setCurrentView,
  setLoading,
  setError,
} = knowledgeSlice.actions;

export default knowledgeSlice.reducer;
