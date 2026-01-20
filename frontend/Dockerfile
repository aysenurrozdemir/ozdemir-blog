FROM node:18-alpine as build

WORKDIR /app

# Package dosyalarını kopyala
COPY package*.json ./

# Dependencies yükle
RUN npm install

# Uygulama dosyalarını kopyala
COPY . .

# Build yap
RUN npm run build

# Production için nginx kullan
FROM nginx:alpine

# Build dosyalarını nginx'e kopyala
COPY --from=build /app/build /usr/share/nginx/html

# Nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]

