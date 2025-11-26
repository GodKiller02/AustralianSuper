import * as React from 'react';
import { motion } from 'framer-motion';
import { FaImage, FaVideo, FaChartBar, FaPaperPlane } from 'react-icons/fa';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { addPost } from '../../store/slices/knowledgeSlice';
import './CreatePost.scss';

export const CreatePost: React.FC = () => {
  const { user } = useAppSelector(state => state.auth);
  const dispatch = useAppDispatch();
  const [content, setContent] = React.useState('');
  const [isExpanded, setIsExpanded] = React.useState(false);

  const handleSubmit = () => {
    if (content.trim() && user) {
      const newPost = {
        id: Date.now().toString(),
        userId: user.id,
        userName: user.name,
        userAvatar: user.avatar,
        content: content.trim(),
        category: 'General',
        tags: [],
        likes: 0,
        comments: [],
        shares: 0,
        timestamp: new Date(),
        isLiked: false,
        isBookmarked: false,
      };

      dispatch(addPost(newPost));
      setContent('');
      setIsExpanded(false);
    }
  };

  return (
    <motion.div
      className="create-post"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="create-post-header">
        <div className="user-avatar">
          {user?.avatar ? (
            <img src={user.avatar} alt={user.name} />
          ) : (
            <div className="avatar-placeholder">{user?.name.charAt(0)}</div>
          )}
        </div>
        <motion.textarea
          className="post-input"
          placeholder="Share your knowledge or ask a question..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onFocus={() => setIsExpanded(true)}
          rows={isExpanded ? 4 : 1}
          whileFocus={{ scale: 1.01 }}
        />
      </div>

      {isExpanded && (
        <motion.div
          className="create-post-actions"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <div className="post-tools">
            <motion.button
              className="tool-button"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              title="Add Image"
            >
              <FaImage />
              <span>Photo</span>
            </motion.button>
            <motion.button
              className="tool-button"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              title="Add Video"
            >
              <FaVideo />
              <span>Video</span>
            </motion.button>
            <motion.button
              className="tool-button"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              title="Add Poll"
            >
              <FaChartBar />
              <span>Poll</span>
            </motion.button>
          </div>

          <div className="post-submit">
            <motion.button
              className="cancel-button"
              onClick={() => {
                setIsExpanded(false);
                setContent('');
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Cancel
            </motion.button>
            <motion.button
              className="submit-button"
              onClick={handleSubmit}
              disabled={!content.trim()}
              whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(0, 102, 204, 0.3)' }}
              whileTap={{ scale: 0.95 }}
            >
              <FaPaperPlane />
              Post
            </motion.button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};
