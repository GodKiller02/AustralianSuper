import * as React from 'react';
import { motion } from 'framer-motion';
import {
  FaHeart,
  FaRegHeart,
  FaComment,
  FaShare,
  FaBookmark,
  FaRegBookmark,
  FaEllipsisH,
} from 'react-icons/fa';
import { useAppDispatch } from '../../store/hooks';
import { likePost, bookmarkPost } from '../../store/slices/knowledgeSlice';
import { Post } from '../../store/slices/knowledgeSlice';
import './PostCard.scss';

export interface IPostCardProps {
  post: Post;
}

export const PostCard: React.FC<IPostCardProps> = ({ post }) => {
  const dispatch = useAppDispatch();
  const [showComments, setShowComments] = React.useState(false);

  const handleLike = () => {
    dispatch(likePost(post.id));
  };

  const handleBookmark = () => {
    dispatch(bookmarkPost(post.id));
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - new Date(date).getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d ago`;
    return new Date(date).toLocaleDateString();
  };

  return (
    <motion.div
      className="post-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{
        y: -5,
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.15)',
      }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <div className="post-header">
        <div className="post-author">
          <div className="author-avatar">
            {post.userAvatar ? (
              <img src={post.userAvatar} alt={post.userName} />
            ) : (
              <div className="avatar-placeholder">{post.userName.charAt(0)}</div>
            )}
          </div>
          <div className="author-info">
            <h4 className="author-name">{post.userName}</h4>
            <span className="post-time">{formatTimestamp(post.timestamp)}</span>
          </div>
        </div>
        <motion.button
          className="post-menu"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <FaEllipsisH />
        </motion.button>
      </div>

      <div className="post-content">
        <p>{post.content}</p>
        {post.images && post.images.length > 0 && (
          <div className="post-images">
            {post.images.map((img, idx) => (
              <motion.img
                key={idx}
                src={img}
                alt="Post content"
                whileHover={{ scale: 1.02 }}
              />
            ))}
          </div>
        )}
      </div>

      {post.category && (
        <div className="post-category">
          <span className="category-badge">{post.category}</span>
        </div>
      )}

      <div className="post-actions">
        <motion.button
          className={`action-button ${post.isLiked ? 'active' : ''}`}
          onClick={handleLike}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {post.isLiked ? <FaHeart /> : <FaRegHeart />}
          <span>{post.likes}</span>
        </motion.button>

        <motion.button
          className="action-button"
          onClick={() => setShowComments(!showComments)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <FaComment />
          <span>{post.comments.length}</span>
        </motion.button>

        <motion.button
          className="action-button"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <FaShare />
          <span>{post.shares}</span>
        </motion.button>

        <motion.button
          className={`action-button bookmark ${post.isBookmarked ? 'active' : ''}`}
          onClick={handleBookmark}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {post.isBookmarked ? <FaBookmark /> : <FaRegBookmark />}
        </motion.button>
      </div>

      {showComments && (
        <motion.div
          className="post-comments"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          {post.comments.length > 0 ? (
            post.comments.map(comment => (
              <div key={comment.id} className="comment">
                <div className="comment-avatar">
                  {comment.userAvatar ? (
                    <img src={comment.userAvatar} alt={comment.userName} />
                  ) : (
                    <div className="avatar-placeholder">{comment.userName.charAt(0)}</div>
                  )}
                </div>
                <div className="comment-content">
                  <strong>{comment.userName}</strong>
                  <p>{comment.content}</p>
                  <span className="comment-time">{formatTimestamp(comment.timestamp)}</span>
                </div>
              </div>
            ))
          ) : (
            <p className="no-comments">No comments yet. Be the first to comment!</p>
          )}
          
          <div className="add-comment">
            <input type="text" placeholder="Write a comment..." />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Post
            </motion.button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};
