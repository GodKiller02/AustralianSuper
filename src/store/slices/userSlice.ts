import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface UserStats {
  balance: number;
  contributions: number;
  performance: number;
  postsCount: number;
  followersCount: number;
  followingCount: number;
}

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'mention' | 'system';
  message: string;
  timestamp: Date;
  read: boolean;
  link?: string;
}

interface UserState {
  stats: UserStats;
  notifications: Notification[];
  bookmarks: string[];
  following: string[];
  preferences: {
    theme: 'light' | 'dark';
    notifications: boolean;
    emailUpdates: boolean;
  };
}

const initialState: UserState = {
  stats: {
    balance: 0,
    contributions: 0,
    performance: 0,
    postsCount: 0,
    followersCount: 0,
    followingCount: 0,
  },
  notifications: [],
  bookmarks: [],
  following: [],
  preferences: {
    theme: 'light',
    notifications: true,
    emailUpdates: true,
  },
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setStats: (state, action: PayloadAction<UserStats>) => {
      state.stats = action.payload;
    },
    addNotification: (state, action: PayloadAction<Notification>) => {
      state.notifications.unshift(action.payload);
    },
    markNotificationRead: (state, action: PayloadAction<string>) => {
      const notification = state.notifications.find(n => n.id === action.payload);
      if (notification) {
        notification.read = true;
      }
    },
    markAllNotificationsRead: (state) => {
      state.notifications.forEach(n => n.read = true);
    },
    addBookmark: (state, action: PayloadAction<string>) => {
      if (!state.bookmarks.includes(action.payload)) {
        state.bookmarks.push(action.payload);
      }
    },
    removeBookmark: (state, action: PayloadAction<string>) => {
      state.bookmarks = state.bookmarks.filter(id => id !== action.payload);
    },
    followUser: (state, action: PayloadAction<string>) => {
      if (!state.following.includes(action.payload)) {
        state.following.push(action.payload);
        state.stats.followingCount++;
      }
    },
    unfollowUser: (state, action: PayloadAction<string>) => {
      state.following = state.following.filter(id => id !== action.payload);
      state.stats.followingCount = Math.max(0, state.stats.followingCount - 1);
    },
    updatePreferences: (state, action: PayloadAction<Partial<UserState['preferences']>>) => {
      state.preferences = { ...state.preferences, ...action.payload };
    },
  },
});

export const {
  setStats,
  addNotification,
  markNotificationRead,
  markAllNotificationsRead,
  addBookmark,
  removeBookmark,
  followUser,
  unfollowUser,
  updatePreferences,
} = userSlice.actions;

export default userSlice.reducer;
