# Çoklu Pazaryeri Entegrasyon Uygulaması

- Mobil: React Native (Expo, TypeScript), React Navigation, NativeWind
- Auth: Firebase Authentication
- DB: Firestore
- Backend: Node.js (Express, TypeScript derlenmiş JS), Firebase Admin
- Bildirim: Firebase Cloud Messaging (altyapı hazır)

## Kurulum
- Gereksinimler: Node 18+, npm, Expo CLI
- Ortam değişkenleri:
  - frontend/.env: EXPO_PUBLIC_BACKEND_URL=http://localhost:8001
  - node-backend/.env: PORT=8001, FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY, CREDENTIALS_ENCRYPTION_KEY

### Mobil (Expo)
1. frontend dizinine geçin
2. npm install
3. npm run web veya npm run ios/android

### Backend (Express)
1. node-backend dizinine geçin
2. Gerekli paketleri yükleyin: express, cors, dotenv, axios, firebase-admin
3. node dist/server.js
4. Sağlık kontrolü: http://localhost:8001/api/health

## Firestore Veri Modeli
- users/{uid}
  - profile: email, name, createdAt
- users/{uid}/stores/{storeId}
  - provider, status, env, sellerId, credentialsRef, createdAt, updatedAt
- users/{uid}/stores/{storeId}/syncLogs/{logId}
  - jobType, status, startedAt, finishedAt, meta
- users/{uid}/stores/{storeId}/webhookEvents/{eventId}
  - type, payload, receivedAt, processedAt, status
- users/{uid}/storeCredentials/{storeId}
  - credentials (encrypted), provider, env, sellerId

## Trendyol Entegrasyonu
- Base URL: PROD https://apigw.trendyol.com, STAGE https://stageapigw.trendyol.com
- Auth: Basic auth apiKey:apiSecret
- Header: User-Agent {sellerId} - {IntegrationName}
- Rate limit: 10 saniye 50 istek, retry/backoff

### Backend API
- POST /api/stores/trendyol/connect
- POST /api/stores/trendyol/test
- GET /api/trendyol/:storeId/products
- POST /api/trendyol/:storeId/products
- PUT /api/trendyol/:storeId/products
- DELETE /api/trendyol/:storeId/products
- GET /api/trendyol/:storeId/products/batch-requests/:batchRequestId
- GET /api/trendyol/:storeId/orders
- GET /api/trendyol/:storeId/claims
- GET /api/trendyol/:storeId/questions
- POST /api/trendyol/:storeId/questions/:id/answer
- POST /api/trendyol/:storeId/inventory/update
- GET /api/trendyol/:storeId/addresses
- GET /api/trendyol/:storeId/brands
- GET /api/trendyol/:storeId/brands/by-name?name=
- GET /api/trendyol/:storeId/categories
- GET /api/trendyol/:storeId/categories/:categoryId/attributes
- POST /api/webhooks/trendyol?uid={uid}&storeId={storeId}

## Firestore Security Rules
- firestore.rules dosyasında istemci erişim politikaları tanımlıdır
- storeCredentials koleksiyonu istemciye kapalıdır

## Test Akışı ve Örnek İstekler
- Mağaza bağlama
```bash
curl -X POST http://localhost:8001/api/stores/trendyol/test \
  -H "Authorization: Bearer <FIREBASE_ID_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"sellerId":"123","apiKey":"KEY","apiSecretKey":"SECRET","env":"STAGE","userAgentName":"SelfIntegration"}'
```
```bash
curl -X POST http://localhost:8001/api/stores/trendyol/connect \
  -H "Authorization: Bearer <FIREBASE_ID_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"sellerId":"123","apiKey":"KEY","apiSecretKey":"SECRET","env":"STAGE","userAgentName":"SelfIntegration"}'
```
- Ürün listeleme
```bash
curl -X GET http://localhost:8001/api/trendyol/<storeId>/products \
  -H "Authorization: Bearer <FIREBASE_ID_TOKEN>"
```
- Stok & fiyat güncelle
```bash
curl -X POST http://localhost:8001/api/trendyol/<storeId>/inventory/update \
  -H "Authorization: Bearer <FIREBASE_ID_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"items":[{"barcode":"8680000000001","quantity":5,"listPrice":299.99,"salePrice":299.99}]}'
```
- Webhook gönderimi
```bash
curl -X POST "http://localhost:8001/api/webhooks/trendyol?uid=<uid>&storeId=<storeId>" \
  -H "Content-Type: application/json" \
  -H "x-trendyol-event: order.created" \
  -d '{"example":"payload"}'
```

## Notlar
- Marketplace API anahtarları mobilde tutulmaz
- Firebase ID token Authorization: Bearer ile backend’e gönderilir
- TLS 1.2+ otomatik kullanılır
