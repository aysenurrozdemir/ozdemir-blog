# Frontend - React + TypeScript Uygulaması

Create React App ile oluşturulmuş modern blog arayüzü. **TypeScript** kullanılarak geliştirilmiştir.

## 📁 Klasör Yapısı

```
frontend/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── BlogPost.tsx          # Blog yazısı componenti
│   │   ├── BlogPost.css
│   │   ├── LoadingSpinner.tsx    # Yükleme göstergesi
│   │   ├── LoadingSpinner.css
│   │   ├── ErrorMessage.tsx      # Hata mesajı
│   │   └── ErrorMessage.css
│   ├── services/
│   │   └── api.ts                # API çağrıları
│   ├── types/
│   │   └── index.ts              # TypeScript type definitions
│   ├── App.tsx                   # Ana component
│   ├── App.css
│   ├── index.tsx                 # Entry point
│   ├── index.css
│   └── react-app-env.d.ts        # React type definitions
├── tsconfig.json                 # TypeScript configuration
└── package.json
```

## 🚀 Çalıştırma

```bash
npm install      # TypeScript dependency'lerini de yükler
npm start        # Development server (http://localhost:3000)
npm run build    # Production build
```

**Not:** İlk kez çalıştırırken `npm install` yapmalısınız. TypeScript ve type definition paketleri otomatik yüklenecek.

## 🔧 Environment Variables

`.env` dosyası oluşturun (opsiyonel):

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Varsayılan olarak `http://localhost:5000/api` kullanılır.

## 📦 Ana Componentler

### App.tsx
- Ana uygulama componenti
- API'den yazıları çeker
- Loading ve error state'lerini yönetir
- TypeScript type'ları ile type-safe

### BlogPost.tsx
- Tek bir blog yazısını gösterir
- Resim, başlık, içerik, tarih gösterir
- `Post` interface'i ile tip güvenliği

### LoadingSpinner.tsx
- Veri yüklenirken gösterilen spinner

### ErrorMessage.tsx
- Hata durumlarında gösterilen mesaj
- Tekrar deneme butonu
- Props interface'i ile type-safe

## 💎 TypeScript Özellikleri

### Type Definitions (`src/types/index.ts`)
- `Post` - Blog yazısı type'ı
- `CreatePostData` - Yeni yazı oluşturma type'ı
- `UpdatePostData` - Yazı güncelleme type'ı
- `UploadResponse` - Resim yükleme response type'ı

### Type Safety
- Tüm componentler type-safe
- API çağrıları generic type'lar ile korunmuş
- Props ve state'ler interface'ler ile tanımlanmış

## 🎨 Stil

- Modern, responsive tasarım
- Gradient renkler
- Hover efektleri
- Mobil uyumlu

## 🔌 API Entegrasyonu

Tüm API çağrıları `src/services/api.ts` dosyasında (TypeScript ile):
- `getPosts(): Promise<Post[]>` - Tüm yazıları getir
- `getPost(id: number): Promise<Post>` - Tek yazı getir
- `createPost(data: CreatePostData): Promise<Post>` - Yeni yazı oluştur
- `updatePost(id: number, data: UpdatePostData): Promise<Post>` - Yazı güncelle
- `deletePost(id: number): Promise<{message: string}>` - Yazı sil
- `uploadImage(file: File): Promise<UploadResponse>` - Resim yükle

Tüm fonksiyonlar type-safe ve Promise döner.

