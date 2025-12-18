# راهنمای Deploy بازی Tic-Tac-Toe

از آنجایی که این بازی از Socket.io استفاده می‌کند و نیاز به اتصال WebSocket دائمی دارد، باید در دو بخش جداگانه Deploy شود:

## بخش 1: Deploy Socket.io Server (روی Railway یا Render)

### گزینه A: Railway (پیشنهادی)

1. به [Railway.app](https://railway.app) بروید و ثبت‌نام کنید
2. یک پروژه جدید ایجاد کنید
3. "Deploy from GitHub repo" را انتخاب کنید
4. Repository را انتخاب کنید و فقط فایل `socket-server.js` را Deploy کنید
5. متغیرهای محیطی را تنظیم کنید:
   - `PORT` = `3001` (یا هر پورتی که Railway اختصاص می‌دهد)
   - `ALLOWED_ORIGINS` = URL پروژه Vercel شما (مثلاً: `https://your-app.vercel.app`)
6. URL سرور را کپی کنید (مثلاً: `https://your-socket-server.railway.app`)

### گزینه B: Render

1. به [Render.com](https://render.com) بروید و ثبت‌نام کنید
2. "New Web Service" را انتخاب کنید
3. Repository را متصل کنید
4. تنظیمات:
   - **Build Command**: `cd socket-server && npm install` (اگر فولدر جداگانه ساختید)
   - **Start Command**: `node socket-server.js`
   - **Environment**: `Node`
5. متغیرهای محیطی را اضافه کنید:
   - `PORT`
   - `ALLOWED_ORIGINS`
6. URL سرور را کپی کنید

## بخش 2: Deploy Next.js App روی Vercel

### روش 1: از طریق Vercel CLI

```bash
# نصب Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# اضافه کردن متغیر محیطی
vercel env add NEXT_PUBLIC_SOCKET_URL
# مقدار را URL سرور Socket.io خود وارد کنید
```

### روش 2: از طریق GitHub و Vercel Dashboard

1. پروژه را روی GitHub Push کنید
2. به [Vercel.com](https://vercel.com) بروید و ثبت‌نام کنید
3. "Import Project" را کلیک کنید
4. Repository را انتخاب کنید
5. تنظیمات پروژه:
   - **Framework Preset**: Next.js
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
6. در بخش Environment Variables:
   - `NEXT_PUBLIC_SOCKET_URL` = URL سرور Socket.io که در بخش 1 ساختید
7. Deploy را کلیک کنید

## ساختار پروژه برای Deploy

```
project/
├── socket-server.js          # سرور Socket.io جداگانه (Deploy روی Railway/Render)
├── socket-server-package.json
├── app/                      # Next.js App (Deploy روی Vercel)
├── components/
├── package.json
└── vercel.json
```

## نکات مهم

1. **CORS**: مطمئن شوید که `ALLOWED_ORIGINS` در سرور Socket.io شامل URL پروژه Vercel شما باشد
2. **Environment Variables**: حتماً `NEXT_PUBLIC_SOCKET_URL` را در Vercel تنظیم کنید
3. **HTTPS**: در Production، هر دو سرور باید HTTPS داشته باشند
4. **WebSocket**: Railway و Render هر دو WebSocket را پشتیبانی می‌کنند

## تست بعد از Deploy

1. پروژه Vercel را باز کنید
2. Console مرورگر را باز کنید (F12)
3. بررسی کنید که اتصال Socket.io برقرار شده باشد
4. یک Room بسازید و با دو دستگاه مختلف تست کنید

## Troubleshooting

**مشکل**: Socket.io به سرور وصل نمی‌شود
- بررسی کنید که `NEXT_PUBLIC_SOCKET_URL` در Vercel تنظیم شده باشد
- بررسی کنید که `ALLOWED_ORIGINS` در سرور Socket.io شامل URL Vercel باشد

**مشکل**: CORS Error
- در `socket-server.js`، `ALLOWED_ORIGINS` را به درستی تنظیم کنید

**مشکل**: 404 در Socket.io
- مطمئن شوید که سرور Socket.io روی Railway/Render در حال اجرا است
- URL را دوباره بررسی کنید

