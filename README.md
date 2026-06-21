# 🎯 PlayHop – Complete Setup Guide
> From zero to live in ~45 minutes

---

## STEP 1 — Copy project into VS Code

1. Open **VS Code**
2. Open a terminal inside VS Code (`Ctrl + ~`)
3. Navigate to where you want the project:
   ```bash
   cd Desktop
   ```
4. Create the project folder and enter it:
   ```bash
   mkdir playhop && cd playhop
   ```
5. Copy all the files from this zip into this folder.
   Your structure should look like:
   ```
   playhop/
   ├── app/
   ├── components/
   ├── lib/
   ├── data/
   ├── package.json
   ├── tailwind.config.js
   └── ...
   ```

---

## STEP 2 — Install dependencies

In your VS Code terminal (inside the playhop folder):
```bash
npm install
```
This installs Next.js, Supabase, Tailwind, Razorpay etc.
Takes about 2 minutes.

---

## STEP 3 — Set up Supabase (Free)

### 3a. Create account & project
1. Go to → https://supabase.com
2. Click **Start your project** → Sign up with GitHub
3. Click **New Project**
4. Name: `playhop` | Password: (save this!) | Region: **Southeast Asia (Singapore)**
5. Wait ~2 minutes for project to spin up

### 3b. Create the database tables
1. In Supabase dashboard → click **SQL Editor** (left sidebar)
2. Click **New Query**
3. Open the file `supabase-schema.sql` from this project
4. Copy everything → paste into SQL Editor → click **Run**
5. You should see "Success. No rows returned"

### 3c. Enable Phone OTP
1. Supabase → **Authentication** → **Providers**
2. Enable **Phone** provider
3. For testing: Enable **"Enable phone confirmations"** = OFF (so any OTP works)
   (For production, connect Twilio here)

### 3d. Get your API keys
1. Supabase → **Settings** → **API**
2. Copy:
   - `Project URL` → this is your `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → this is your `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → this is your `SUPABASE_SERVICE_ROLE_KEY`

---

## STEP 4 — Set up Razorpay (Free test mode)

1. Go to → https://dashboard.razorpay.com
2. Sign up (use your phone number)
3. Skip KYC for now (test mode works without it)
4. Go to **Settings** → **API Keys**
5. Click **Generate Test Key**
6. Copy:
   - Key ID → `RAZORPAY_KEY_ID` and `NEXT_PUBLIC_RAZORPAY_KEY_ID`
   - Key Secret → `RAZORPAY_KEY_SECRET`

---

## STEP 5 — Create your .env.local file

In VS Code, create a new file called `.env.local` in the root of the project.
Paste this and fill in your values:

```env
# SUPABASE
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...your-anon-key
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...your-service-role-key

# RAZORPAY
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxx
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxx

# APP
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

⚠️ NEVER commit .env.local to GitHub. It's already in .gitignore.

---

## STEP 6 — Run the app locally

```bash
npm run dev
```

Open your browser → http://localhost:3000

You should see the PlayHop login screen! 🎉

### Test the flow:
1. Enter any 10-digit number
2. Click Send OTP
3. Since test mode is on in Supabase, use OTP: **123456**
4. You're in → browse zones → book → pay (test card below)

### Razorpay test card:
```
Card Number : 4111 1111 1111 1111
Expiry      : Any future date (e.g. 12/26)
CVV         : Any 3 digits
OTP         : 1234
```

### Razorpay test UPI:
```
UPI ID: success@razorpay
```

---

## STEP 7 — Deploy to Vercel (Free, ~5 minutes)

### 7a. Push to GitHub
```bash
git init
git add .
git commit -m "Initial PlayHop commit"
```
Go to https://github.com → New repository → name: `playhop`
```bash
git remote add origin https://github.com/YOUR_USERNAME/playhop.git
git push -u origin main
```

### 7b. Deploy on Vercel
1. Go to → https://vercel.com
2. Sign up with GitHub
3. Click **Add New Project**
4. Import your `playhop` repo
5. Click **Environment Variables** → add ALL keys from your .env.local
6. Click **Deploy**
7. In ~2 minutes, your app is live at `playhop.vercel.app` 🚀

### 7c. Update Supabase redirect URL
1. Supabase → **Authentication** → **URL Configuration**
2. Add your Vercel URL to **Redirect URLs**:
   `https://playhop.vercel.app/auth/callback`

---

## PROJECT STRUCTURE (what each file does)

```
playhop/
│
├── app/                          # All pages (Next.js App Router)
│   ├── page.js                   # Root → redirects to /home
│   ├── layout.js                 # Root layout (fonts, metadata)
│   ├── globals.css               # Global styles + Tailwind
│   │
│   ├── (auth)/login/page.js      # Login with OTP & Google
│   ├── auth/callback/route.js    # OAuth callback handler
│   │
│   ├── (main)/
│   │   ├── home/page.js          # Main discovery screen
│   │   ├── zone/[slug]/page.js   # Zone detail + booking flow
│   │   ├── booking/page.js       # My Bookings screen
│   │   └── profile/page.js       # User profile screen
│   │
│   └── api/
│       ├── zones/route.js        # GET /api/zones - zone data API
│       └── payment/
│           └── create-order/route.js  # POST - creates Razorpay order
│
├── components/
│   ├── layout/BottomNav.js       # Bottom navigation bar
│   ├── zones/ZoneCard.js         # Zone listing card
│   ├── zones/CategoryFilter.js   # Category pills filter
│   └── ui/SearchBar.js           # Search input
│
├── lib/
│   ├── supabase.js               # Browser Supabase client
│   ├── supabase-server.js        # Server Supabase client
│   └── razorpay.js               # Razorpay checkout helper
│
├── data/
│   └── bangalore-zones.json      # 15 real Bangalore play zones
│
├── supabase-schema.sql           # Database schema (run in Supabase)
├── .env.local.example            # Environment variable template
├── tailwind.config.js            # Tailwind configuration
├── next.config.js                # Next.js configuration
└── package.json                  # Dependencies
```

---

## PHASE 2 FEATURES (build next)

After Phase 1 is live, here's what to build:

| Feature | What to build |
|---|---|
| Real-time slots | Store slot bookings in Supabase, block sold-out slots |
| Google Maps | Embed map in zone detail showing location |
| QR Tickets | Generate QR code after payment using `qrcode` npm package |
| Push Notifications | Booking reminders via Supabase Edge Functions |
| Admin Dashboard | Separate `/admin` route for zone operators |
| Reviews & Ratings | Post-visit review flow |
| Referral System | Share code → get ₹50 off |
| Corporate Packages | Bulk booking with invoice |

---

## COMMON ERRORS & FIXES

| Error | Fix |
|---|---|
| `Module not found: @/lib/supabase` | Make sure `jsconfig.json` has `"paths": {"@/*": ["./*"]}` |
| `hydration mismatch` | Add `'use client'` at top of components using useState |
| `Razorpay is not defined` | The script loads async — always use `loadRazorpay()` helper |
| `Invalid API key` | Double-check .env.local values, restart `npm run dev` after changes |
| Supabase OTP not working | Go to Supabase → Auth → Providers → Phone → disable confirmations for testing |

---

## TECH STACK SUMMARY

| Layer | Tech | Cost |
|---|---|---|
| Frontend | Next.js 14 + Tailwind CSS | Free |
| Backend | Next.js API Routes | Free |
| Auth | Supabase Auth (OTP + Google) | Free |
| Database | Supabase PostgreSQL | Free (500MB) |
| Payments | Razorpay | Free (test) / 2% per txn (live) |
| Deployment | Vercel | Free |
| Domain | GoDaddy / Namecheap | ~₹800/yr |

**Total monthly cost to run: ₹0** (until you scale)

---

Good luck Heena! 🚀 You're building something real.
