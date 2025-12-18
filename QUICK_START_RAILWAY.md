# راهنمای سریع Deploy روی Railway ⚡

## مرحله 1: Push به GitHub

```bash
# 1. روی GitHub یک Repository جدید بساز
# 2. سپس این دستورات را اجرا کن:

git remote add origin YOUR_GITHUB_REPO_URL
git branch -M main
git push -u origin main
```

## مرحله 2: Deploy روی Railway

### 🚀 مراحل:

1. **برو به Railway**: https://railway.app
2. **Login با GitHub** (اولین بار)
3. **"New Project"** → **"Deploy from GitHub repo"**
4. **Repository را انتخاب کن**
5. Railway به صورت خودکار:
   - `socket-server.js` را تشخیص می‌دهد
   - Dependencies را نصب می‌کند
   - سرور را اجرا می‌کند

### ⚙️ تنظیمات لازم:

در صفحه **Settings** → **Variables**:

1. **ALLOWED_ORIGINS** را اضافه کن:
   - بعد از Deploy Vercel، URL آن را اینجا قرار بده
   - مثال: `https://your-app.vercel.app`

### 📋 Start Command:

Railway باید این را به صورت خودکار تشخیص دهد:
```
node socket-server.js
```

اگر نه، در Settings → **Deploy** → **Start Command** اضافه کن.

### ✅ تست:

بعد از Deploy، به این URL برو:
```
https://YOUR-PROJECT.up.railway.app/health
```

باید ببینی:
```json
{"status":"ok","timestamp":"..."}
```

### 🔗 URL Socket.io Server:

این URL را کپی کن - برای استفاده در Vercel نیاز داری:
```
https://YOUR-PROJECT.up.railway.app
```

## مرحله 3: Deploy Next.js روی Vercel

1. به [vercel.com](https://vercel.com) برو
2. با GitHub Login کن
3. **"Add New Project"**
4. Repository را انتخاب کن
5. در **Environment Variables**:
   - Key: `NEXT_PUBLIC_SOCKET_URL`
   - Value: URL Railway که کپی کردی
6. **Deploy** کن

## مرحله 4: تنظیم CORS

1. به Railway برگرد
2. متغیر `ALLOWED_ORIGINS` را به URL Vercel تغییر بده
3. Railway خودکار Restart می‌کند

## ✅ تمام!

بازی الان Online است! 🎉

