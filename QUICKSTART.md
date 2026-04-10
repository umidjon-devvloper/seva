# ⚡ TEZKOR BOSHLASH QO'LLANMASI

## 🚀 3 Ta Qadamda Ishga Tushirish

### Qadam 1: Paketlarni O'rnatish
```bash
cd seva-next-app
npm install
```

### Qadam 2: Development Serverini Boshlash
```bash
npm run dev
```

### Qadam 3: Brauzerda Ochish
`http://localhost:3000` ga o'ting

✅ **Tayyor!** Landing page ishlayapti!

---

## 🎨 Asosiy O'zgarishlar

### 1️⃣ Instagram Link
**File:** `app/page.tsx`
**Qator:** ~61
```jsx
// O'shnish:
<a href="https://instagram.com/YOUR_USERNAME_HERE">
```

### 2️⃣ Telegram Link
**File:** `app/page.tsx`
**Qator:** ~66
```jsx
// O'shnish:
<a href="https://t.me/YOUR_USERNAME_HERE">
```

### 3️⃣ Telefon Raqamlar
**File:** `app/page.tsx`
**Qator:** ~76-84
```jsx
<a href="tel:+998XXXXXXXXXXX">📞 +998 XX XXX XX XX</a>
```

### 4️⃣ QR Code Text
**File:** `app/page.tsx`
**Qator:** ~110
```jsx
<p>Qr Code: @YOUR_HANDLE_HERE</p>
```

### 5️⃣ Map Koordinatalari
**File:** `app/page.tsx`
**Qator:** ~99
```jsx
src="https://www.google.com/maps/embed?pb=...&2d64.430866!3d39.776589..."
                                              ↑ longitude    ↑ latitude
```

---

## 🎨 Ranglarni O'zgartirish

### Pink Rangi O'zgartirish
**File:** `app/page.tsx`
```jsx
// Shunday bo'lgan joyni toping:
from-pink-300 to-pink-200 hover:from-pink-400

// O'zingizning ranglaringizga o'zgarting:
from-purple-300 to-purple-200  // Purple uchun
from-red-300 to-red-200        // Qizil uchun
from-blue-300 to-blue-200      // Ko'k uchun
```

---

## 🔗 Barcha O'zarish Link Texhnikalari

### Telefonga Qo'ng'iroq Qilish
```jsx
<a href="tel:+998-90-710-29-39">Call us</a>
```

### WhatsApp
```jsx
<a href="https://wa.me/998907102939">WhatsApp</a>
```

### Email
```jsx
<a href="mailto:info@seva.com">Email</a>
```

### YouTube
```jsx
<a href="https://youtube.com/@sevacafe">YouTube</a>
```

### TikTok
```jsx
<a href="https://tiktok.com/@sevacafe">TikTok</a>
```

---

## 📦 Production-ga Tayyorlash

### Build qilish:
```bash
npm run build
```

### Lokal tekshirish:
```bash
npm start
```

---

## ❓ Tez FAQ

**S: Kabi, nima uchun server ishlamaydi?**
A: Boshqa port ishlatib ko'ring: `npm run dev -- -p 3001`

**S: Instagram linkim ishlamaydi**
A: Instagram username-ni tekshiring. Togri: `https://instagram.com/username` (@ siz)

**S: Map ko'rinmaydi**
A: Koordinatalari to'g'ri ekanligini tekshiring. Format: `39.776589,64.430866`

**S: Qanday nashr qilish kerak?**
A: Vercel (https://vercel.com) da deploy qiling. 1 klik!

---

## 🎯 Keyingi Qadamlar (Ixtiyori)

- [ ] Admin panel qo'shish
- [ ] Online ordering system
- [ ] Menu gallery
- [ ] Customer reviews
- [ ] Booking system
- [ ] Payment integration

---

**Sizga omad! 🍰**
