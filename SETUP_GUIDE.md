# Complete Setup Guide - 90-Day Transformation Tracker

This guide will walk you through setting up your transformation tracker from scratch.

## Step 1: Supabase Setup

### Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Choose your organization
4. Enter project details:
   - **Name**: fitness-tracker (or your choice)
   - **Database Password**: Choose a strong password
   - **Region**: Choose closest to you
5. Click "Create new project" and wait for setup (2-3 minutes)

### Run Database Schema

1. In your Supabase dashboard, go to **SQL Editor** (left sidebar)
2. Open the file `supabase/schema.sql` from this project
3. Copy all the contents
4. Paste into the SQL Editor
5. Click "Run" to execute the schema
6. You should see "Success. No rows returned" message

This creates:
- All database tables (profiles, daily_checklist, workout_logs, etc.)
- Row Level Security policies
- Storage buckets for photos
- Indexes for performance

### Get Your Credentials

1. Go to **Project Settings** (gear icon in sidebar)
2. Click **API** in the settings menu
3. Copy these values:
   - **Project URL** (under "Project URL")
   - **anon public** key (under "Project API keys")

## Step 2: Local Development Setup

### Install Node.js

Make sure you have Node.js 18+ installed:
```bash
node --version
```

If not installed, download from [nodejs.org](https://nodejs.org)

### Install Dependencies

In the project directory:
```bash
npm install
```

This installs:
- Next.js
- React
- Supabase client
- Framer Motion
- Tailwind CSS
- Lucide React (icons)
- And other dependencies

### Configure Environment Variables

1. Copy the example file:
   ```bash
   cp .env.local.example .env.local
   ```

2. Open `.env.local` in a text editor

3. Add your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   ```

   Replace with the values you copied from Supabase.

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

You should see the transformation tracker homepage!

## Step 3: Netlify Deployment

### Prepare for Deployment

1. Make sure your code is working locally
2. Test all pages: Home, Workout, Progress, Profile
3. Commit your code (but DON'T commit .env.local!)

### Create GitHub Repository

```bash
git init
git add .
git commit -m "Initial commit - 90 Day Transformation Tracker"
```

Create a new repository on GitHub, then:
```bash
git remote add origin https://github.com/yourusername/your-repo.git
git branch -M main
git push -u origin main
```

### Deploy to Netlify

1. Go to [netlify.com](https://netlify.com) and login
2. Click "Add new site" → "Import an existing project"
3. Choose "GitHub" and authorize Netlify
4. Select your repository
5. Netlify will auto-detect Next.js:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
6. Click "Show advanced" → "Add environment variable"
7. Add both environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL` = your Supabase URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your Supabase anon key
8. Click "Deploy site"

Wait 2-3 minutes for the build to complete.

### Access Your Site

Once deployed, Netlify gives you a URL like:
`https://random-name-123.netlify.app`

You can customize this:
1. Go to Site settings → Domain management
2. Click "Options" → "Edit site name"
3. Choose a better name like `my-transformation-tracker`

Or add a custom domain!

## Step 4: Customize for Your Journey

### Set Your Start Date

Edit `app/page.tsx` line 62:
```typescript
const startDate = '2025-01-01'; // Change to your actual start date
```

Also update in `app/workout/page.tsx` line 80.

### Customize Workouts

Edit `app/workout/page.tsx` to modify exercises:

```typescript
const workoutProgram = {
  push: [
    { name: 'Your Exercise', sets: 3, reps: 12, rest: 90 },
    // Add more exercises
  ],
  pull: [
    // Your pull exercises
  ],
  legs: [
    // Your leg exercises
  ],
};
```

### Adjust Checklist Items

Edit `app/page.tsx` to customize your daily checklist based on your personal routine.

### Change Colors

Edit `tailwind.config.ts` to change the gradient theme:

```typescript
backgroundImage: {
  'gradient-purple': 'linear-gradient(135deg, #your-color1, #your-color2)',
}
```

## Step 5: Using the App

### Daily Routine

1. **Morning**: Open the app and check off your morning routine items
2. **Workout**: Navigate to Workout tab, start your session, track exercises
3. **Throughout Day**: Update steps, water intake
4. **Evening**: Complete evening checklist items

### Weekly Progress

Every 7 days:
1. Take progress photos (front, side, back)
2. Log body measurements
3. Update weight

### Track Your Progress

- View Analytics tab to see completion rates
- Check your streak on the home page
- Review progress photos weekly

## Troubleshooting

### Database Errors

**Problem**: "relation does not exist" error
**Solution**: Make sure you ran the complete schema from `supabase/schema.sql`

**Problem**: "JWT expired" or authentication errors
**Solution**: Check that your Supabase anon key is correct in environment variables

### Build Errors

**Problem**: Build fails on Netlify
**Solution**:
1. Check environment variables are set correctly
2. Make sure you pushed all files to GitHub
3. Check Netlify build logs for specific errors

**Problem**: "Module not found" errors
**Solution**: Run `npm install` and commit package-lock.json

### Styling Issues

**Problem**: Tailwind classes not working
**Solution**: Make sure tailwind.config.ts is properly configured and globals.css imports Tailwind directives

## Next Steps

Once everything is set up:

1. **Set up authentication**: Add Supabase auth to allow login/signup
2. **Add real data**: Connect all pages to Supabase to persist data
3. **Add more features**: Journal entries, diet tracking, routines guide
4. **Share progress**: Add export/share functionality

## Need Help?

- Check Supabase documentation: [supabase.com/docs](https://supabase.com/docs)
- Check Next.js documentation: [nextjs.org/docs](https://nextjs.org/docs)
- Check Netlify documentation: [docs.netlify.com](https://docs.netlify.com)

## Congratulations!

You now have a fully functional transformation tracking app! Start your 90-day journey today! 💪

Remember:
- Consistency is key
- Track everything
- Review your progress weekly
- Celebrate small wins
- Never give up!

**Your transformation starts now!**
