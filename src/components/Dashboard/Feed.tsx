import * as React from 'react';
import { motion } from 'framer-motion';
import { CreatePost } from './CreatePost';
import { PostCard } from './PostCard';
import { useAppSelector } from '../../store/hooks';
import './Feed.scss';

export const Feed: React.FC = () => {
  const { posts, loading } = useAppSelector(state => state.knowledge);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <motion.div
      className="feed"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <CreatePost />

      {loading ? (
        <div className="feed-loading">
          <motion.div
            className="loading-spinner"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
          <p>Loading posts...</p>
        </div>
      ) : (
        <div className="posts-container">
          {posts.length > 0 ? (
            posts.map(post => (
              <PostCard key={post.id} post={post} />
            ))
          ) : (
            <motion.div
              className="no-posts"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <h3>No posts yet</h3>
              <p>Be the first to share something with the community!</p>
            </motion.div>
          )}
        </div>
      )}
    </motion.div>
  );
};
