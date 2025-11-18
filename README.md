# 90-Day Transformation Tracker

A beautiful, mobile-first fitness transformation tracking web application.

## Features

- Daily Checklist System with morning, daytime, evening routines
- Workout Tracking with Push/Pull/Legs program and rest timers
- Progress Photos and Measurements tracking
- Analytics Dashboard with completion rates and streaks
- Profile Management with achievements

## Tech Stack

- Next.js 14+ (App Router)
- Supabase (PostgreSQL)
- Tailwind CSS with custom gradients
- Framer Motion animations
- Lucide React icons
- Netlify hosting

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up Supabase:
   - Create project at supabase.com
   - Run schema from `supabase/schema.sql`
   - Copy credentials to `.env.local`

3. Run development server:
   ```bash
   npm run dev
   ```

4. Open http://localhost:3000

## Environment Variables

Create `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## Deployment

Deploy to Netlify:
1. Push code to GitHub
2. Connect to Netlify
3. Add environment variables
4. Deploy!

## License

MIT License

**Start your transformation today!** 💪
