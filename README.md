# 🔥 Aseman-Atash | آسمانِ آتش (v3)

**A 3D Military Simulation Game Built with Three.js**

[English](#english) • [فارسی](#فارسی)

---

## English

Aseman-e Atash is a 3D browser-based military simulation game built with **Three.js (r187)** and **WebGL 2**, featuring a bilingual Persian/English interface.

Explore a detailed military base, operate vehicles and launchers, complete missions, and experience an immersive 3D environment.

### 🎮 Gameplay Gallery

<!-- Add your gameplay screenshots to the screenshots/ folder -->

<!--
![Main Menu](screenshots/main-menu.png)
![Gameplay](screenshots/gameplay.png)
![Military Base](screenshots/military-base.png)
-->

### 🚀 Quick Start — Offline Single-File Version

1. Download `Aseman-Atash.html` (approximately 31 MB).
2. Open it directly in a modern **Google Chrome** or **Microsoft Edge** browser.
3. Make sure your browser supports **WebGL 2**.

No installation or internet connection is required to play the standalone version.

### 🎯 Controls & Game Modes

| Feature | Controls / Instructions |
|---|---|
| Mission (`Enter Base`) | Walk to the command desk using `W`, press `E`, and select a mission card. |
| Launcher Driving | Drive with `W`, brake with `Space`, and exit after stopping with `E`. |
| Jeep Tour | Drive and steer with `W` / `A` / `D`; toggle camera distance with `V`. |
| Practice Mode | Open time and loadout settings with `B`, then apply and reset. |
| Map | Open with `M`; left-click to place a pin and right-click to remove it. |
| Pause Menu | Press `Esc`. |
| Launch Camera | Switch camera angles with `C`, orbit around the rocket using the mouse, and return with `Space`. |
| Settings | Change language, base name, graphics quality, and camera style. |
| Group Patrol (Melty) | Additional group patrol code is available in `game/`. Use `P` to broadcast position, `Space` for handbrake, and `Backspace` to return to the route. |

### ⚙️ Settings

The game includes configurable options:

- Persian and English interface.
- Custom military base name (up to 24 characters).
- Adjustable graphics quality.
- Classic and over-the-shoulder camera styles.
- Browser-based settings persistence using `localStorage`.

### 💻 Run & Edit Locally

You can run the development version locally using Python 3.

**Windows:**

```bash
py -3 run_local.py
```

**macOS / Linux:**

```bash
python3 run_local.py
```

Open the local URL displayed in your terminal.

### 🔧 Build the Offline Single-File Version

After editing the source files inside `game/`, rebuild the standalone HTML version:

```bash
python3 offline.py --output my-game.html
```

This generates a single HTML file containing the bundled game.

### 📁 Repository Structure

```text
Aseman-Atash/
│
├── Aseman-Atash.html       # Offline single-file game
├── game/                   # Core source code and game assets
│   ├── index.html
│   └── SOURCES.md
│
├── tools/                  # Terrain, map, and cloud generation tools
├── renderer-source/        # Optional renderer source files
│
├── run_local.py            # Local development server
├── offline.py              # Single-file build utility
│
└── README-FA.txt           # Persian documentation
```

### 🌐 Online Demo — GitHub Pages

The browser-based development version is located in the `game/` directory.

To publish it using GitHub Pages:

1. Open the repository settings.
2. Navigate to **Settings → Pages**.
3. Select **GitHub Actions** as the deployment source.
4. Configure a workflow to deploy the contents of the `game/` directory.

Once deployment is configured successfully, the game can be accessed at:

https://vahidbabaee.github.io/Aseman-Atash/

### 🛠️ Technologies

- JavaScript
- Three.js (r187)
- WebGL 2
- HTML5
- CSS3
- Python 3

### 📜 Credits & Licenses

Third-party libraries, fonts, and assets used in this project include:

- Three.js
- three-mesh-bvh
- Vazirmatn font
- Poly Haven
- Natural Earth

For detailed asset credits, attribution, and license information, see:

[game/SOURCES.md](game/SOURCES.md)

### 💾 Releases & Updates

Check the repository's **Releases** section for published versions and downloadable builds.

### ⚠️ Notes

- WebGL 2 support is required.
- The standalone HTML version is designed for offline gameplay.
- Some optional features may require additional services or integrations.
- Browser settings are stored locally and are not automatically synchronized between devices.
- Performance depends on your hardware and browser configuration.

### 👨‍💻 Developer

**Vahid Babaee**

GitHub: [@vahidbabaee](https://github.com/vahidbabaee)

---

## فارسی

# 🔥 آسمانِ آتش (نسخه ۳)

آسمان آتش یک بازی شبیه‌ساز نظامی سه‌بعدی مبتنی بر مرورگر است که با استفاده از **Three.js (r187)** و **WebGL 2** توسعه داده شده است.

این بازی دارای رابط کاربری فارسی و انگلیسی بوده و شامل پایگاه نظامی سه‌بعدی، تأسیسات زیرزمینی، خودروهای نظامی، لانچرها، مأموریت‌های مختلف و محیطی با جزئیات سه‌بعدی است.

### 🎮 تصاویر بازی

<!-- تصاویر بازی را در پوشه screenshots قرار دهید -->

<!--
![منوی اصلی](screenshots/main-menu.png)
![محیط بازی](screenshots/gameplay.png)
![پایگاه نظامی](screenshots/military-base.png)
-->

### 🚀 اجرای سریع — نسخه تک‌فایلی آفلاین

1. فایل `Aseman-Atash.html` را دانلود کنید (حدود ۳۱ مگابایت).
2. آن را مستقیماً با مرورگر به‌روز **Google Chrome** یا **Microsoft Edge** باز کنید.
3. مطمئن شوید مرورگر از **WebGL 2** پشتیبانی می‌کند.

برای اجرای نسخه تک‌فایلی، نیازی به نصب برنامه یا اتصال اینترنت نیست.

### 🎯 کنترل‌ها و حالت‌های بازی

| قابلیت | کنترل و توضیحات |
|---|---|
| مأموریت (`ورود به پایگاه`) | با `W` به میز فرماندهی نزدیک شوید، `E` را بزنید و کارت مأموریت را انتخاب کنید. |
| رانندگی با لانچر | حرکت با `W`، ترمز با `Space` و پیاده‌شدن پس از توقف با `E`. |
| گردش با جیپ | حرکت و فرمان با `W`، `A` و `D`؛ تغییر فاصله دوربین با `V`. |
| حالت تمرین | با `B` تنظیمات زمان و تجهیزات را باز کنید و سپس اعمال و بازچینی کنید. |
| نقشه | با `M` نقشه را باز کنید؛ کلیک چپ برای قراردادن نشان و کلیک راست برای حذف آن. |
| منوی توقف | با `Esc`. |
| دوربین پرتاب | تغییر زاویه با `C`، چرخش دور موشک با ماوس و بازگشت با `Space`. |
| گشت گروهی (Melty) | کد مربوط به این قابلیت در پوشه `game/` قرار دارد. با `P` موقعیت را ارسال کنید، `Space` ترمز دستی و `Backspace` بازگشت به مسیر است. |

### ⚙️ تنظیمات بازی

- انتخاب زبان فارسی یا انگلیسی.
- انتخاب نام اختصاصی پایگاه (حداکثر ۲۴ حرف).
- تنظیم کیفیت گرافیکی.
- انتخاب زاویه دوربین کلاسیک یا روی شانه.
- ذخیره تنظیمات در حافظه محلی مرورگر با استفاده از `localStorage`.

### 💻 اجرا و ویرایش محلی

برای اجرای نسخه توسعه، Python 3 را نصب کنید.

**ویندوز:**

```bash
py -3 run_local.py
```

**لینوکس و مک:**

```bash
python3 run_local.py
```

سپس آدرس محلی نمایش‌داده‌شده در ترمینال را در مرورگر باز کنید.

### 🔧 ساخت نسخه تک‌فایلی آفلاین

پس از ویرایش فایل‌های داخل پوشه `game/`، برای ساخت دوباره نسخه تک‌فایلی بازی دستور زیر را اجرا کنید:

```bash
python3 offline.py --output my-game.html
```

این دستور یک فایل HTML مستقل و شامل فایل‌های بسته‌بندی‌شده بازی ایجاد می‌کند.

### 📁 ساختار مخزن

```text
Aseman-Atash/
│
├── Aseman-Atash.html       # نسخه تک‌فایلی آفلاین
├── game/                   # کدهای اصلی و دارایی‌های بازی
│   ├── index.html
│   └── SOURCES.md
│
├── tools/                  # ابزارهای تولید زمین، نقشه و ابر
├── renderer-source/        # فایل‌های اختیاری موتور نمایش
│
├── run_local.py            # اجرای سرور محلی
├── offline.py              # ابزار ساخت نسخه تک‌فایلی
│
└── README-FA.txt           # راهنمای فارسی
```

### 🌐 اجرای آنلاین — GitHub Pages

نسخه تحت وب بازی در پوشه `game/` قرار دارد.

برای انتشار بازی با GitHub Pages:

1. وارد تنظیمات مخزن شوید.
2. به بخش **Settings → Pages** بروید.
3. گزینه **GitHub Actions** را به‌عنوان منبع انتشار انتخاب کنید.
4. یک Workflow برای انتشار محتوای پوشه `game/` تنظیم کنید.

پس از تنظیم موفق انتشار، بازی از طریق آدرس زیر در دسترس خواهد بود:

https://vahidbabaee.github.io/Aseman-Atash/

### 🛠️ فناوری‌های استفاده‌شده

- JavaScript
- Three.js (r187)
- WebGL 2
- HTML5
- CSS3
- Python 3

### 📜 منابع و مجوزها

کتابخانه‌ها، فونت‌ها و منابع استفاده‌شده در پروژه شامل موارد زیر هستند:

- Three.js
- three-mesh-bvh
- فونت Vazirmatn
- Poly Haven
- Natural Earth

برای مشاهده جزئیات منابع، اعتبار سازندگان و مجوزها به فایل زیر مراجعه کنید:

[game/SOURCES.md](game/SOURCES.md)

### 💾 نسخه‌ها و به‌روزرسانی‌ها

برای مشاهده نسخه‌های منتشرشده و دریافت فایل‌های بازی، به بخش **Releases** مخزن GitHub مراجعه کنید.

### ⚠️ نکات مهم

- اجرای بازی به پشتیبانی مرورگر از WebGL 2 نیاز دارد.
- نسخه تک‌فایلی HTML برای اجرای آفلاین طراحی شده است.
- برخی قابلیت‌های اختیاری ممکن است به سرویس‌ها یا یکپارچه‌سازی‌های اضافی نیاز داشته باشند.
- تنظیمات مرورگر به‌صورت محلی ذخیره می‌شوند و بین دستگاه‌ها همگام‌سازی خودکار ندارند.
- عملکرد بازی به سخت‌افزار و تنظیمات مرورگر بستگی دارد.

### 👨‍💻 سازنده

**Vahid Babaee**

گیت‌هاب: [@vahidbabaee](https://github.com/vahidbabaee)

---

**ساخته‌شده با ❤️ برای علاقه‌مندان به بازی‌های سه‌بعدی و شبیه‌سازهای نظامی.**
