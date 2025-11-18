# Quick Start Guide

Get your 90-Day Transformation Tracker up and running in 5 minutes!

## Prerequisites
- Node.js 18+ installed
- A Supabase account (free tier works!)

## 5-Minute Setup

### 1. Install Dependencies (1 min)
```bash
npm install
```

### 2. Create Supabase Project (2 min)
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Copy your project URL and anon key

### 3. Set Up Database (1 min)
1. In Supabase, go to SQL Editor
2. Copy & paste contents from `supabase/schema.sql`
3. Click "Run"

### 4. Configure Environment (30 sec)
```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your Supabase credentials:
```
NEXT_PUBLIC_SUPABASE_URL=your-url-here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-key-here
```

### 5. Start the App (30 sec)
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## You're Ready!

Your transformation tracker is now running locally. Start checking off your daily tasks!

## Next Steps

### Customize Your Journey
- Edit `app/page.tsx` line 62 to set your start date
- Modify workouts in `app/workout/page.tsx`
- Adjust checklist items to match your routine

### Deploy to Production
See `SETUP_GUIDE.md` for detailed deployment instructions to Netlify.

## Need Help?

- **Can't connect to database?** Check your Supabase credentials in `.env.local`
- **Build errors?** Run `npm install` again
- **Styling issues?** Clear `.next` folder: `rm -rf .next`

## Tips for Success

1. **Be Consistent**: Check in daily, even if just for 30 seconds
2. **Track Everything**: The more data you have, the better insights you'll get
3. **Review Weekly**: Every Sunday, review your progress photos and stats
4. **Celebrate Wins**: Hit a 7-day streak? Take a moment to celebrate!

## Features Included

- Daily checklist with morning/daytime/evening routines
- Workout tracker with rest timer
- Progress photos and measurements
- Analytics dashboard
- Streak tracking
- Profile management

**Your 90-day transformation starts today!** 💪

For detailed documentation, see:
- `README.md` - Full project overview
- `SETUP_GUIDE.md` - Complete setup and deployment guide
