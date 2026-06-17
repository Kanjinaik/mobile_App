# RealEstate Reels

An Instagram-style **real estate** platform: users browse property listings in an
image feed and a video feed, post their own listings (image/video → description →
contact), save favourites to a wishlist, and buy listing packages. A web **admin**
panel handles moderation (approve/reject), the user database, packages and payments.

| Part | Folder | Stack |
|------|--------|-------|
| Mobile app (frontend) | [`mobile_App`](./mobile_App) | React Native + Expo (TypeScript) |
| Backend API + Admin panel | [`mobile_Admin`](./mobile_Admin) | Laravel (PHP) + MySQL |

## Features

**Mobile app (`mobile_App`)**
- Logo header + bottom tabs: **Images**, **Videos**, **Add**, **Profile**
- Register / login (token auth)
- Instagram-style feed of approved listings (image & video)
- Add a listing: pick image/video → title, description, price, location, contact
- Wishlist (save/remove), My Listings (view/delete)
- Profile (edit name/contact), Packages (buy)

**Admin panel (`mobile_Admin`, web)**
- Dashboard with counts
- Image listing / Video listing
- Pending / Approved / Rejected lists with approve / reject / delete
- User database (name, email, contact, listing count) with delete
- Packages (create/delete)
- Payment gateway (records of in-app purchases — stub gateway, swap for Razorpay/Stripe)

---

## Prerequisites
- **PHP 8.2+**, **Composer**
- **MySQL 8+**
- **Node.js 18+** and **npm**
- For running the mobile app: the **Expo Go** app on your phone, or an Android/iOS emulator.

---

## 1. Backend setup (`mobile_Admin`)

```bash
cd mobile_Admin
composer install
cp .env.example .env
php artisan key:generate
```

Create the MySQL database and user (or edit `.env` to match your own credentials):

```sql
CREATE DATABASE realestate CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'realestate'@'127.0.0.1' IDENTIFIED BY 'realestate';
GRANT ALL PRIVILEGES ON realestate.* TO 'realestate'@'127.0.0.1';
FLUSH PRIVILEGES;
```

Migrate, seed demo data, and link storage:

```bash
php artisan migrate --seed
php artisan storage:link
php artisan serve --host=0.0.0.0 --port=8000
```

- **Admin panel:** http://localhost:8000/admin  ·  login `admin@example.com` / `password`
- **API base:** http://localhost:8000/api
- **Demo user:** `user@example.com` / `password`

## 2. Frontend setup (`mobile_App`)

```bash
cd mobile_App
npm install
npx expo start
```

Then scan the QR code with **Expo Go** (phone) or press `a` (Android emulator) / `i`
(iOS simulator).

### Pointing the app at the backend
The app auto-detects your computer's IP from the Expo bundler, so on a real device on
the same Wi-Fi it usually "just works" against `http://<your-ip>:8000`.

To override, create `mobile_App/.env`:

```
EXPO_PUBLIC_API_URL=http://192.168.1.10:8000
```

(Android emulator uses `http://10.0.2.2:8000` automatically.)

---

## API overview

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/register` | – | Register, returns token |
| POST | `/api/login` | – | Login, returns token |
| GET  | `/api/listings?type=image\|video` | – | Approved feed |
| GET  | `/api/me` | ✓ | Current user |
| POST | `/api/listings` | ✓ | Create listing (multipart) |
| GET  | `/api/my-listings` | ✓ | Own listings |
| DELETE | `/api/listings/{id}` | ✓ | Delete own listing |
| GET  | `/api/wishlist` | ✓ | Wishlist |
| POST | `/api/wishlist/{listing}` | ✓ | Toggle wishlist |
| GET  | `/api/packages` | – | Packages |
| POST | `/api/packages/{package}/purchase` | ✓ | Buy package (stub) |
| PUT  | `/api/profile` | ✓ | Update name/contact |

---

## Notes / next steps
This is a working MVP foundation. Planned polish: likes/comments, image carousels per
listing, push notifications, real payment gateway, search & filters, and chat.
