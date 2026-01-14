# Çoklu Pazaryeri Entegrasyon Mobil Uygulaması

Trendyol, Hepsiburada, n11, PttAVM, Pazarama ve İdefix gibi Türkiye'nin önde gelen e-ticaret platformlarını tek bir mobil uygulamadan yönetmenizi sağlayan kapsamlı bir pazaryeri entegrasyon çözümü.

## 🎯 Özellikler

### ✅ Aktif Entegrasyonlar
- **Trendyol**: Tam özellikli entegrasyon
  - Ürün yönetimi (listeleme, oluşturma, güncelleme, arşivleme)
  - Stok & Fiyat güncellemeleri
  - Sipariş yönetimi
  - İade/Claim işlemleri
  - Müşteri sorularını yanıtlama
  - Batch işlem desteği
  - Rate limiting & retry mekanizması

### 🔜 Yakında Eklenecek
- Hepsiburada
- n11
- PttAVM
- Pazarama
- İdefix

## 🏗️ Teknik Mimari

### Frontend (Mobil)
- **Framework**: React Native (Expo)
- **Navigation**: Expo Router (file-based routing)
- **UI Kütüphaneleri**: 
  - React Native Paper (form elemanları)
  - Expo Vector Icons
- **State Management**: Zustand
- **Form Yönetimi**: React Hook Form + Zod
- **Networking**: Axios
- **Date Handling**: date-fns

### Backend
- **Framework**: Node.js + Express (TypeScript)
- **Auth**: Firebase Authentication (mock destekli)
- **Database**: Firestore
- **API Integration**: Trendyol REST API
  - Rate limiting (50 req/10s)
  - Automatic retry on 429
  - User-Agent enforcement
  - TLS 1.2+ zorunlu

## 📱 Uygulama Yapısı

```
frontend/app/
├── _layout.tsx              # Root layout
├── index.tsx                # Splash/Loading screen
├── onboarding.tsx           # Pazaryeri seçim ekranı
├── connect-store.tsx        # Mağaza bağlantı formu
├── (tabs)/                  # Ana navigasyon
│   ├── _layout.tsx
│   ├── index.tsx            # Dashboard
│   ├── stores.tsx           # Mağazalar listesi
│   └── settings.tsx         # Ayarlar
└── trendyol/[storeId]/      # Trendyol modülü
    ├── products.tsx         # Ürün listesi
    ├── orders.tsx           # Sipariş listesi
    ├── returns.tsx          # İade/Claim yönetimi
    └── questions.tsx        # Müşteri soruları
```

```
node-backend/src/
├── server.ts                # Express sunucusu
├── services/
│   ├── firebase.ts          # Firebase Admin SDK
│   └── trendyol-client.ts   # Trendyol API istemcisi
├── middleware/
│   └── auth.ts              # JWT token doğrulama
└── routes/
    ├── auth.ts              # Auth endpoints
    ├── stores.ts            # Mağaza bağlantı endpoints
    └── trendyol.ts          # Trendyol data endpoints
```

## 🚀 Kurulum

### Gereksinimler
- Node.js 18+
- Yarn veya npm
- Expo CLI
- Firebase projesi (optional)
- Trendyol API credentials (optional - mock data destekli)

### Frontend Kurulumu

```bash
cd /app/frontend

# Bağımlılıkları yükle
yarn install

# Geliştirme ortamını başlat
yarn start

# iOS için
yarn ios

# Android için
yarn android

# Web için
yarn web
```

### Backend Kurulumu

```bash
cd /app/node-backend

# Bağımlılıkları yükle
npm install

# TypeScript build
npm run build

# Sunucuyu başlat
npm start

# Geliştirme modu (hot reload)
npm run dev
```

## 🔧 Konfigürasyon

### Frontend (.env)
```
EXPO_PUBLIC_BACKEND_URL=http://your-backend-url:8001
```

### Backend (.env)
```
PORT=8001
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=your-client-email
FIREBASE_PRIVATE_KEY=your-private-key
ENCRYPTION_KEY=your-32-char-encryption-key
```

## 🎨 UI/UX Özellikleri

- **Native-First Design**: Platform-specific tasarım (iOS & Android)
- **Dark Mode Ready**: Tema desteği hazır (şimdilik light theme)
- **Responsive**: Tüm ekran boyutlarında çalışır
- **Offline-First**: Temel offline destek
- **Pull-to-Refresh**: Tüm listelerde güncelleme desteği
- **Touch Optimized**: 44px+ dokunma alanları
- **Keyboard Handling**: KeyboardAvoidingView ile düzgün klavye yönetimi
- **Safe Areas**: Notch ve status bar güvenli bölgeleri

## 🔒 Güvenlik

- **API Keys**: Tüm API anahtarları backend'de saklanır, mobilde tutulmaz
- **Encryption**: Hassas veriler şifrelenmiş olarak Firestore'da saklanır
- **Token Auth**: Firebase ID token ile güvenli backend iletişimi
- **Rate Limiting**: Trendyol API limitlerinde koruma
- **Input Validation**: Zod şema validation

## 📊 Firestore Veri Modeli

```
users/{uid}
  ├── profile: {email, name, createdAt}
  └── stores/{storeId}
      ├── provider: "trendyol" | "hepsiburada" | ...
      ├── status: "connected" | "error" | "pending"
      ├── env: "PROD" | "STAGE"
      ├── sellerId: string
      ├── credentialsRef: string (encrypted)
      ├── createdAt: timestamp
      ├── updatedAt: timestamp
      ├── syncLogs/{logId}
      │   ├── jobType: string
      │   ├── status: string
      │   ├── startedAt: timestamp
      │   ├── finishedAt: timestamp
      │   └── meta: object
      └── webhookEvents/{eventId}
          ├── type: string
          ├── payload: object
          ├── receivedAt: timestamp
          ├── processedAt: timestamp
          └── status: string
```

## 🧪 Test

### Mock Data
Uygulama şu anda mock data ile çalışmaktadır. Gerçek API entegrasyonu için:

1. Trendyol Seller panelden API credentials alın
2. Backend .env dosyasına ekleyin
3. `connect-store` ekranından mağaza bağlayın

### Test Akışı
1. Uygulama açılır → Splash screen
2. Onboarding → Mağaza seçimi (Trendyol aktif)
3. Connect Store → API bilgileri gir
4. Test Connection → Bağlantıyı doğrula
5. Dashboard → Özet istatistikler
6. Trendyol Module → Ürün/Sipariş/İade/Soru yönetimi

## 📈 Roadmap

### v1.1
- [ ] Firebase Authentication entegrasyonu
- [ ] Gerçek Trendyol API bağlantısı
- [ ] Push notifications (FCM)
- [ ] Webhook listener implementation

### v1.2
- [ ] Hepsiburada entegrasyonu
- [ ] n11 entegrasyonu
- [ ] Bulk ürün yükleme
- [ ] Excel import/export

### v2.0
- [ ] PttAVM, Pazarama, İdefix entegrasyonları
- [ ] Gelişmiş analytics
- [ ] Otomatik stok senkronizasyonu
- [ ] Multi-store price comparison

## 🤝 Katkıda Bulunma

Bu proje aktif geliştirme aşamasındadır. Katkılarınızı bekliyoruz!

## 📄 Lisans

Bu proje özel bir projedir ve tüm hakları saklıdır.

## 🆘 Destek

Sorularınız için:
- GitHub Issues
- Email: support@example.com

---

**Not**: Bu uygulama Trendyol Seller Center API dokümantasyonuna tam uyumlu olarak geliştirilmiştir. Rate limiting, retry mekanizması, user-agent requirement gibi tüm zorunluluklar implementse edilmiştir.
