import React from 'react';
import '../styles/post.css';

/**
 * Format an ISO timestamp into a readable date/time string. This
 * helper uses the browser's locale settings. For a more
 * comprehensive solution you might use a library like date-fns or
 * dayjs.
 */
function formatTimestamp(iso) {
  try {
    const date = new Date(iso);
    return date.toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch (err) {
    return iso;
  }
}

/**
 * Post component renders an individual post. It displays the author's
 * avatar or initials, name, headline, timestamp and the post content.
 */
const Post = ({ post }) => {
  return (
    <article className="card post mb-4">
      <div className="post-header flex items-center mb-2">
        {post.authorAvatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.authorAvatar} alt="avatar" className="post-avatar" />
        ) : (
          <div className="post-avatar placeholder">
            {post.authorName[0].toUpperCase()}
          </div>
        )}
        <div className="post-author-info ml-2">
          <div className="author-name text-lg">{post.authorName}</div>
          {post.authorHeadline && (
            <div className="author-headline text-sm text-gray">
              {post.authorHeadline}
            </div>
          )}
          <div className="timestamp text-sm text-gray">{formatTimestamp(post.timestamp)}</div>
        </div>
      </div>
      <div className="post-content">
        <p>{post.content}</p>
      </div>
    </article>
  );
};

export default Post;