# Aseman-Atash | آسمانِ آتش (v3)

[English](#english) • [فارسی](#فارسی)

---

## English

A 3D browser game built with **Three.js (r187)** and **WebGL 2**, featuring a bilingual Persian/English interface.

### Quick Start (Offline Single File)
1. Download `Aseman-Atash.html` (~31 MB).
2. Open it directly in a modern **Chrome** or **Edge** browser with **WebGL 2** support (no internet connection or installation required).

### Controls & Game Modes
- **Mission (`Enter Base`):** Walk to the command desk with `W`, press `E`, and pick a mission card.
- **Launcher Driving:** Drive with `W`, brake with `Space`, exit after stopping with `E`.
- **Jeep Tour:** Drive/steer with `W` / `A` / `D`, toggle camera distance with `V`.
- **Practice:** Open time and loadout settings with `B`, then apply and reset.
- **Map & Menu:** Open the map with `M` (left-click to pin, right-click to remove), pause menu with `Esc`.
- **Launch Camera:** Switch angles with `C`, orbit around the rocket with the mouse, return with `Space`.
- **Settings:** Switch language (English/Persian), base name (up to 24 chars), graphics quality, and camera style (classic / over-the-shoulder); saved in `localStorage`.
- **Group Patrol (Melty):** Full code is inside `game/` (`P` broadcast position, `Space` handbrake, `Backspace` return to route).

### Run & Edit Locally
```bash
# Windows
py -3 run_local.py

# macOS / Linux
python3 run_local.py
```

Rebuild the single-file offline version after editing `game/`:
```bash
python3 offline.py --output my-game.html
```

### Repository Structure
- `Aseman-Atash.html` — Offline single-file build
- `game/` — Core source code, assets, index.html, and SOURCES.md
- `tools/` — Scripts for regenerating terrain, maps, and clouds
- `renderer-source/` — Optional source entry for rebuilding the 3D renderer
- `run_local.py` & `offline.py` — Local dev server and single-file bundler
- `README-FA.txt` — Full Persian text guide

### Online Demo (GitHub Pages)

The web version lives in `game/`. To host it online, enable `Settings → Pages → GitHub Actions` and add a workflow that deploys `./game`.

### Credits & Licenses

Third-party library and asset credits (Three.js r187, three-mesh-bvh, Vazirmatn font, Poly Haven, and Natural Earth) are listed in `game/SOURCES.md`.

---

## فارسی

یک بازی وب سه‌بعدی مبتنی بر Three.js (r187) و WebGL 2 با رابط دوزبانه (فارسی / انگلیسی).

### اجرای سریع (نسخه آفلاین)
1. فایل `Aseman-Atash.html` (حدود ۳۱ مگابایت) را دانلود کنید.
2. آن را مستقیماً در مرورگر به‌روز **Chrome** یا **Edge** با پشتیبانی WebGL 2 باز کنید (بدون نیاز به اینترنت یا نصب برنامه).

### کنترل‌ها و حالت‌های بازی
- **مأموریت (ورود به پایگاه):** با `W` به میز فرماندهی نزدیک شوید و `E` را بزنید تا کارت مأموریت انتخاب کنید.
- **رانندگی با لانچر:** حرکت با `W`، ترمز با `Space`، پیاده شدن پس از توقف با `E`.
- **گردش با جیپ:** حرکت و پیچیدن با `W`، `A`، `D` و تغییر فاصله دوربین با `V`.
- **تمرین:** تنظیم ساعت و تجهیزات با `B` و «اعمال و بازچینی».
- **نقشه و منو:** نقشه با `M` (سنجاق با کلیک چپ و حذف با کلیک راست)، منوی توقف با `Esc`.
- **تماشای پرتاب:** تغییر زاویه با `C`، چرخش دور موشک با ماوس و بازگشت با `Space`.
- **تنظیمات:** تغییر زبان (فارسی/انگلیسی)، نام پایگاه (تا ۲۴ حرف)، کیفیت گرافیک و زاویه دوربین (کلاسیک / روی شانه)؛ ذخیره‌سازی در `localStorage` مرورگر انجام می‌شود.
- **گشت گروهی (Melty):** کد کامل در پوشه `game/` موجود است (`P` اعلام موقعیت، `Space` ترمز دستی، `Backspace` بازگشت به مسیر).

### اجرا و ویرایش محلی
```bash
# ویندوز
py -3 run_local.py

# مک و لینوکس
python3 run_local.py
```

برای ساخت دوباره فایل تکی پس از ویرایش فایل‌های داخل `game/`:
```bash
python3 offline.py --output my-game.html
```

### ساختار مخزن
- `Aseman-Atash.html` — نسخه تکی و آفلاین بازی
- `game/` — کدهای اصلی، دارایی‌ها، index.html و SOURCES.md
- `tools/` — اسکریپت‌های بازسازی زمین، نقشه و ابرها
- `renderer-source/` — ورودی اختیاری بازسازی موتور نمایش سه‌بعدی
- `run_local.py` و `offline.py` — اجرای سرور محلی و ساخت نسخه تکی
- `README-FA.txt` — راهنمای کامل متنی فارسی

### انتشار آنلاین (GitHub Pages)

نسخه تحت وب در پوشه `game/` قرار دارد؛ برای انتشار آنلاین، در `Settings → Pages → GitHub Actions` را انتخاب کنید و یک workflow برای deploy کردن `./game` اضافه کنید.

### منابع و مجوزها

جزئیات کتابخانه‌ها و دارایی‌های استفاده‌شده در `game/SOURCES.md` آمده است.
