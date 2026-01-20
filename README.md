# Özdemir Blog

Blog uygulaması - React frontend ve Node.js backend.

## Gereksinimler

- Node.js (v16+)
- MySQL Server
- AWS S3 (opsiyonel)

## Kurulum

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm start
```

## 📚 Teknolojiler

- **Frontend**: React, TypeScript, Axios
- **Backend**: Node.js, Express
- **Database**: MySQL (MySQL Workbench ile yönetim)
- **Storage**: AWS S3
- **Deployment**: Docker, Heroku, Vercel, AWS

## 📖 API Endpoints

- `GET /api/posts` - Tüm blog yazılarını getir
- `GET /api/posts/:id` - Belirli bir yazıyı getir
- `POST /api/posts` - Yeni yazı oluştur (admin)
- `PUT /api/posts/:id` - Yazı güncelle (admin)
- `DELETE /api/posts/:id` - Yazı sil (admin)
- `POST /api/upload` - Fotoğraf yükle (S3'e)

## 🔧 Development

Backend portu: `5001`
Frontend portu: `3000`

