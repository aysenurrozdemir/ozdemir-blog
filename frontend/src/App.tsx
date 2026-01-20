import React, { useState, useEffect } from 'react';
import './App.css';
import BlogPost from './components/BlogPost';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import AddPostForm from './components/AddPostForm';
import { getPosts } from './services/api';
import { Post } from './types';

function App() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState<boolean>(false);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      const data = await getPosts();
      setPosts(data);
    } catch (err) {
      setError('Yazılar yüklenirken bir hata oluştu. Lütfen tekrar deneyin.');
      console.error('Error fetching posts:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePostAdded = (newPost: Post): void => {
    setPosts([newPost, ...posts]); // Yeni yazıyı en üste ekle
    setShowAddForm(false);
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="container">
          <div className="header-content">
            <div>
              <h1>Özdemir Blog</h1>
              <p className="subtitle">Seyahat ve Kültür</p>
            </div>
            <button 
              className="add-post-button"
              onClick={() => setShowAddForm(true)}
              title="Yeni Yazı Ekle"
            >
              <span className="plus-icon">+</span>
              Yeni Yazı
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="container">
          {loading && <LoadingSpinner />}
          {error && <ErrorMessage message={error} onRetry={fetchPosts} />}
          {!loading && !error && posts.length === 0 && (
            <div className="no-posts">
              <p>Henüz yazı bulunmamaktadır.</p>
            </div>
          )}
          {!loading && !error && posts.map((post) => (
            <BlogPost key={post.id} post={post} />
          ))}
        </div>
      </main>

      {showAddForm && (
        <AddPostForm
          onPostAdded={handlePostAdded}
          onCancel={() => setShowAddForm(false)}
        />
      )}

      <footer className="app-footer">
        <div className="container">
          <p>&copy; 2024 Özdemir Blog. Tüm hakları saklıdır.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

