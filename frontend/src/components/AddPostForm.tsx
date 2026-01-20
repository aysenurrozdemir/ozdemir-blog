import React, { useState } from 'react';
import './AddPostForm.css';
import { createPost, uploadImage } from '../services/api';
import { Post } from '../types';

interface AddPostFormProps {
  onPostAdded: (post: Post) => void;
  onCancel: () => void;
}

const AddPostForm: React.FC<AddPostFormProps> = ({ onPostAdded, onCancel }) => {
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const file = e.target.files?.[0];
    if (file) {
      // Dosya tipi kontrolü
      if (!file.type.startsWith('image/')) {
        setError('Lütfen bir resim dosyası seçin!');
        return;
      }

      // Dosya boyutu kontrolü (5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Resim boyutu 5MB\'dan küçük olmalıdır!');
        return;
      }

      setImageFile(file);
      setError(null);

      // Preview oluştur
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setError(null);

    if (!title.trim() || !content.trim()) {
      setError('Başlık ve içerik gereklidir!');
      return;
    }

    setLoading(true);

    try {
      let imageUrl = null;

      // Önce resmi yükle (varsa)
      if (imageFile) {
        const uploadResponse = await uploadImage(imageFile);
        imageUrl = uploadResponse.image_url;
      }

      // Sonra yazıyı oluştur
      const newPost = await createPost({
        title: title.trim(),
        content: content.trim(),
        image_url: imageUrl || undefined,
        author: 'Admin'
      });

      // Formu temizle
      setTitle('');
      setContent('');
      setImageFile(null);
      setImagePreview(null);

      // Parent component'e haber ver
      onPostAdded(newPost);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Yazı eklenirken bir hata oluştu. Lütfen tekrar deneyin.');
      console.error('Error creating post:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-post-overlay">
      <div className="add-post-form-container">
        <div className="add-post-form-header">
          <h2>Yeni Yazı Ekle</h2>
          <button className="close-button" onClick={onCancel} type="button">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="add-post-form">
          {error && (
            <div className="form-error">
              {error}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="title">Başlık *</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Yazı başlığını girin"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="content">İçerik *</label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Yazı içeriğini girin"
              rows={10}
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="image">Resim (Opsiyonel)</label>
            <input
              type="file"
              id="image"
              accept="image/*"
              onChange={handleImageChange}
              disabled={loading}
            />
            {imagePreview && (
              <div className="image-preview">
                <img src={imagePreview} alt="Preview" />
                <button
                  type="button"
                  onClick={() => {
                    setImageFile(null);
                    setImagePreview(null);
                  }}
                  className="remove-image-button"
                >
                  Resmi Kaldır
                </button>
              </div>
            )}
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={onCancel}
              className="cancel-button"
              disabled={loading}
            >
              İptal
            </button>
            <button
              type="submit"
              className="submit-button"
              disabled={loading}
            >
              {loading ? 'Ekleniyor...' : 'Yazı Ekle'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPostForm;

