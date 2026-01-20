import React from 'react';
import './BlogPost.css';
import { Post } from '../types';

interface BlogPostProps {
  post: Post;
}

const BlogPost: React.FC<BlogPostProps> = ({ post }) => {
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>): void => {
    const target = e.target as HTMLImageElement;
    target.style.display = 'none';
  };

  return (
    <article className="blog-post">
      {post.image_url && (
        <div className="post-image-container">
          <img 
            src={post.image_url} 
            alt={post.title}
            className="post-image"
            onError={handleImageError}
          />
        </div>
      )}
      
      <div className="post-content">
        <h2 className="post-title">{post.title}</h2>
        
        <div className="post-meta">
          <span className="post-author">
            <strong>Yazar:</strong> {post.author}
          </span>
          <span className="post-date">
            {formatDate(post.created_at)}
          </span>
        </div>
        
        <div className="post-body">
          {post.content.split('\n').map((paragraph: string, index: number) => (
            paragraph.trim() && (
              <p key={index} className="post-paragraph">
                {paragraph.trim()}
              </p>
            )
          ))}
        </div>
      </div>
    </article>
  );
};

export default BlogPost;

