# Harar Microfinance Institution S.C. (React + Vite)

Multilingual React website for **Harar Microfinance Institution S.C.** supporting **English**, **Amharic (አማርኛ)**, **Afaan Oromo**, and **Harari (ሐረሪ ሲናን)**.

## Features
- 4-language instant switcher (`LanguageContext`)
- Home page with editable 4-language hero carousel, stats, FAQs, testimonials carousel, and latest news preview
- About page with Company Profile, Mission/Vision/Core Values, Top Management, Department Heads, and Board of Directors
- Products & Services overview (`/products`), Saving Products (`/saving`), 21 Loan Products card grid with search/filters (`/loan`), and Islamic Products (`/islamic`)
- News & Updates blog (`/news`, `/news/:id`) with password-protected Admin Dashboard (`/admin`) backed by `public/api/news.php`
- Contact page (`/contact`) backed by `public/send.php` (PHPMailer)

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```
Deploy the generated `dist/` folder to your web host (PHP 8+ recommended for `send.php` and `api/news.php`).
