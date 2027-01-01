# NSAMS Website

A responsive Next.js prototype for the National Smart Auto-Rickshaw Management System.

## Run locally
```bash
npm install
npm run dev
```

## Important
- The current dashboard metrics and vehicle records are clearly marked demonstration data.
- Vehicle lookup is a frontend demonstration until a secure Supabase backend is connected.
- No sensor data is real until authenticated device ingestion is configured.
- No legal fine is created automatically. Potential events require authorized human review.
- Do not publish personal driver identity data in public profiles.
- Configure Supabase URL and publishable key as environment variables before enabling the real backend. Never put service-role keys in browser code.

## Deploy
Set the Vercel Root Directory to `nsams-website`, framework to Next.js, then configure the required environment variables after the Supabase schema and RLS policies have been verified.