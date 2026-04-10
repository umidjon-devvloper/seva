# 🎂 Seva Café & Bakery - Landing Page

Modern va chiroyli Seva branding uchun Next.js-da yaratilgan responsive landing page.

## 🎨 Xususiyatlar

✨ **Responsive Design** - Barcha telefonlarda yaxshi ko'rinadi
🎨 **Beautiful UI** - Pink & Purple gradient background
📱 **Mobile Optimized** - Touch-friendly buttons
📞 **Contact Integration** - Click to call functionality
🗺️ **Google Maps** - Embedded location map
📷 **Social Links** - Instagram va Telegram
⚡ **Fast Loading** - Optimized for speed
🔍 **SEO Ready** - Meta tags configured

## 📋 Talablar

- Node.js 18+ (Download: https://nodejs.org)
- npm yoki yarn

## 🚀 Ishga Tushirish

### 1. Paketlarni O'rnatish

```bash
cd seva-next-app
npm install
```

Yoki yarn ishlatgan bo'lsa:
```bash
yarn install
```

### 2. Development Serverini Ishga Tushirish

```bash
npm run dev
```

Yoki yarn:
```bash
yarn dev
```

Bu komanda serverini `http://localhost:3000` da ishga tushiradi.

Brauzeringizda `http://localhost:3000` ochib, saytni ko'ring!

### 3. Production Build

```bash
npm run build
npm start
```

## 📁 Fayl Strukturasi

```
seva-next-app/
├── app/
│   ├── page.tsx              # Main landing page
│   ├── layout.tsx            # Layout configuration
│   └── globals.css           # Global styles
├── next.config.js            # Next.js config
├── tailwind.config.ts        # Tailwind CSS config
├── postcss.config.mjs        # PostCSS config
├── tsconfig.json             # TypeScript config
├── package.json              # Dependencies
└── README.md                 # Documentation
```

## ⚙️ Customization

### Instagram & Telegram Linklerini Almashtirish

`app/page.tsx` faylini oching va quyidagi linklerni o'zingiznikiga almashtiring:

**Instagram uchun:**
```jsx
<a href="https://instagram.com/your_username">
```

**Telegram uchun:**
```jsx
<a href="https://t.me/your_username">
```

### Telefon Raqamlarini O'zgartirish

Quyidagi joylarni o'zingizning raqamlaringiz bilan almashtiring:

```jsx
<a href="tel:+998907102939">📞 +998 90 710 29 39</a>
<a href="tel:+998917122939">📞 +998 91 712 29 39</a>
```

### QR Code Textini O'zgartirish

```jsx
<p className="text-gray-600 mb-4 font-semibold">Qr Code: @your_handle</p>
```

### Colorlarni O'zgartirish

`tailwind.config.ts` faylida:

```javascript
extend: {
  colors: {
    brown: {
      800: '#your-color-code', // #6b4423 o'rniga
    },
  },
}
```

**Pink Shriftning Intensivligini O'zgartirish:**
- `from-pink-300` va `to-pink-200` dagi pink ranglarni o'zgartiring
- Masalan: `from-pink-400 to-pink-300`

## 🗺️ Google Maps Koordinatalarini O'zgartirish

`app/page.tsx` faylida quyidagi linkda koordinatalarni o'zgartiring:

```jsx
src="https://www.google.com/maps/embed?pb=...&2d64.430866!3d39.776589..."
```

**Yangi koordinatalarni qanday qo'shish:**
1. Google Maps da saytingizni topish
2. Koordinatalarni ko'chirish (latitude, longitude)
3. Shu koordinatalarni yuqoridagi linkda almashtirish

## 🌐 Deployment (Nashr)

### Vercel (Eng oson usul)

1. **Vercel akkauntini yaratish:** https://vercel.com
2. **GitHub akkauntingizni ulang**
3. **Proyektni import qiling**
4. **Deploy tugmasini bosing**

```bash
npm install -g vercel
vercel
```

### Netlify

1. https://netlify.com ga o'ting
2. **New site from Git** ni tanlang
3. **GitHub** ni ulang
4. **Build va deploy** ni ishga tushiring

### Boshqa variantlar
- GitHub Pages
- AWS Amplify
- DigitalOcean
- Heroku

## 🔧 Masalalar va Yechimlar

### Port 3000 ishlatilmoqda

```bash
npm run dev -- -p 3001
```

### Node modules o'chib ketgan

```bash
rm -rf node_modules
npm install
```

### Cache masalasi

```bash
npm run build -- --no-cache
```

## 📚 Foydali Linklar

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [React](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)

## 🎯 Keyingi Qadamlar

1. **Instagram akkauntini qo'shish**
2. **Telegram bot integratsiyasi**
3. **Online order system**
4. **Photo gallery** qo'shish
5. **Menu va narxlar**
6. **Customer reviews**

## 📝 License

MIT License - Bepul ishlatishingiz mumkin

## 💬 Savollar?

Savollar bo'lsa, ma'lumotlarni qayta tekshiring yoki developer ga murojaat qiling.

---

**Created with ❤️ for Seva Café & Bakery**

Tashkent, Uzbekistan 🇺🇿
