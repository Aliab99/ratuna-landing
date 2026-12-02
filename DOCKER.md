# راهنمای اجرای راتونا با Docker و Docker Compose

این پروژه با معماری **Multi-Stage Build** و خروجی **`standalone`** در Next.js 15 داکرایز شده است (اجرای غیرروت، `dumb-init`، فایل‌سیستم Read-Only، محدودیت منابع، لاگ چرخشی و Healthcheck اختصاصی روی `/api/health`).

---

## ۱. تنظیم متغیرهای محیطی (اختیاری برای شروع سریع)

```bash
cp .env.example .env
```

مهم‌ترین متغیرها در فایل `.env`:

- `NEXT_PUBLIC_SITE_URL`: دامنه نهایی سایت برای سئو، `sitemap.xml` و `canonical` (در زمان Build تزریق می‌شود، مثلاً `https://ratuna.ir`)
- `APP_URL`: آدرس اصلی سرویس در زمان اجرا
- `APP_PORT`: پورت میزبان برای سرویس Next.js (پیش‌فرض `3000`)
- `NGINX_HTTP_PORT`: پورت میزبان در صورت فعال‌سازی پروفایل Nginx (پیش‌فرض `80`)

---

## ۲. اجرای نسخه پروداکشن (مستقیم)

```bash
docker compose up -d --build
```

سرویس روی `http://localhost:3000` در دسترس خواهد بود.

بررسی سلامت سرویس:

```bash
docker compose ps
curl http://localhost:3000/api/health
```

---

## ۳. اجرای نسخه پروداکشن همراه با Reverse Proxy (Nginx)

برای سرورهای واقعی که نیاز به فشرده‌سازی Gzip، هدرهای امنیتی و کش طولانی فایل‌های استاتیک دارند:

```bash
docker compose --profile proxy up -d --build
```

سرویس از طریق Nginx غیرروت روی پورت `80` (یا مقدار `NGINX_HTTP_PORT`) در دسترس خواهد بود.

---

## ۴. اجرای حالت توسعه (Development با Hot Reload)

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build
```

---

## ۵. دستورات پرکاربرد مدیریت

```bash
# مشاهده لاگ‌های زنده
docker compose logs -f web

# بازسازی تمیز پس از تغییر NEXT_PUBLIC_SITE_URL یا کدها
docker compose build --no-cache web && docker compose up -d

# توقف و حذف کانتینرها (با حفظ کش تصاویر)
docker compose down

# توقف کامل به همراه حذف Volume کش
docker compose down -v
```
