# Backend API

Node.js + Express ile oluşturulmuş REST API.

## 📁 Klasör Yapısı

```
backend/
├── config/
│   ├── database.js    # SQLite database yapılandırması
│   └── s3.js          # AWS S3 yapılandırması
├── routes/
│   ├── posts.js       # Blog yazıları endpoints
│   └── upload.js      # Fotoğraf yükleme endpoints
├── database/          # SQLite database dosyası (otomatik oluşturulur)
├── server.js          # Ana server dosyası
└── package.json
```

## 🔧 Environment Variables

`.env` dosyası oluşturun:

```env
PORT=5000
NODE_ENV=development
DATABASE_PATH=./database/blog.db
FRONTEND_URL=http://localhost:3000

# AWS S3 (opsiyonel)
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_REGION=eu-north-1
AWS_S3_BUCKET_NAME=
```

## 🚀 Çalıştırma

```bash
npm install
npm run dev    # Development (nodemon ile)
npm start      # Production
```

## 📡 API Endpoints

### Posts
- `GET /api/posts` - Tüm yazıları getir
- `GET /api/posts/:id` - Tek yazı getir
- `POST /api/posts` - Yeni yazı oluştur
- `PUT /api/posts/:id` - Yazı güncelle
- `DELETE /api/posts/:id` - Yazı sil

### Upload
- `POST /api/upload/image` - Tek resim yükle (form-data: `image`)
- `POST /api/upload/images` - Çoklu resim yükle (form-data: `images[]`)

## 🗄️ Database

**SQLite** kullanılıyor. İlk çalıştırmada otomatik oluşturulur.

### Posts Tablosu
```sql
CREATE TABLE posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  image_url TEXT,
  author TEXT DEFAULT 'Admin',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

