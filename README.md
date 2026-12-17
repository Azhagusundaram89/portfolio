# Azhagusundaram A. — Developer Portfolio

Personal portfolio website built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Local Development (Windows PowerShell)

```powershell
cd d:\portfolio
npm install
npm run dev
```

## Optional: Enable Contact Form Delivery (EmailJS)

1. Copy `.env.example` to `.env`:
   ```powershell
   Copy-Item .env.example .env
   ```
2. Add your `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` from [EmailJS](https://www.emailjs.com/).
3. Restart `npm run dev`.

## Lint & Production Build

```powershell
npm run lint
npm run build
npm run preview
```

## Deploy to GitHub & Vercel (Windows PowerShell)

```powershell
cd d:\portfolio
git config user.name "AZHAGUSUNDARAM A."
git config user.email "azhagusundaram89@gmail.com"
git add .
git commit -m "Deploy Azhagusundaram A. developer portfolio"
git remote add origin https://github.com/Azhagusundaram89/<your-repo-name>.git
git push -u origin main
```

Then import the repository in [Vercel](https://vercel.com/new) (Vite is auto-detected) and click **Deploy**. Add your custom domain anytime under **Project Settings → Domains**.
