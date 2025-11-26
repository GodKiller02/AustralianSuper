import * as React from 'react';
import { motion } from 'framer-motion';
import { Feed } from './Feed';
import { ProfileCard, QuickStatsCard } from './ProfileCard';
import { TrendingTopics } from './TrendingTopics';
import { useAppDispatch } from '../../store/hooks';
import { setPosts, setTrending } from '../../store/slices/knowledgeSlice';
import './Dashboard.scss';

export const Dashboard: React.FC = () => {
  const dispatch = useAppDispatch();

  React.useEffect(() => {
    // Mock data for posts
    const mockPosts = [
      {
        id: '1',
        userId: '2',
        userName: 'Sarah Johnson',
        userAvatar: '',
        content: 'Just reviewed my super balance and I\'m on track for my retirement goals! The new investment options are fantastic. Has anyone else explored the sustainable investment portfolio?',
        category: 'Investment',
        tags: ['retirement', 'investment'],
        likes: 24,
        comments: [],
        shares: 5,
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        isLiked: false,
        isBookmarked: false,
      },
      {
        id: '2',
        userId: '3',
        userName: 'Michael Chen',
        userAvatar: '',
        content: 'Attended the financial wellness webinar today. Great tips on maximizing contributions and tax benefits. Highly recommend checking out the recorded session!',
        category: 'Education',
        tags: ['webinar', 'tax'],
        likes: 18,
        comments: [],
        shares: 3,
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
        isLiked: false,
        isBookmarked: false,
      },
      {
        id: '3',
        userId: '4',
        userName: 'Emma Williams',
        userAvatar: '',
        content: 'Question for the community: What\'s the best strategy for salary sacrificing? I\'m considering increasing my contributions but want to understand the tax implications better.',
        category: 'Discussion',
        tags: ['salary-sacrifice', 'tax'],
        likes: 12,
        comments: [],
        shares: 2,
        timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
        isLiked: false,
        isBookmarked: true,
      },
    ];

    dispatch(setPosts(mockPosts));
    dispatch(setTrending([
      'Retirement Planning',
      'Investment Options',
      'Tax Benefits',
      'Financial Wellness',
      'Market Updates',
    ]));
  }, [dispatch]);

  return (
    <motion.div
      className="dashboard"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="dashboard-layout">
        <aside className="dashboard-left">
          <ProfileCard />
          <QuickStatsCard />
        </aside>

        <main className="dashboard-center">
          <Feed />
        </main>

        <aside className="dashboard-right">
          <TrendingTopics />
        </aside>
      </div>
    </motion.div>
  );
};
