# Asha Clinic - Deployment Checklist

## Environment Variables
- [ ] `DATABASE_URL`
- [ ] `JWT_SECRET`
- [ ] `TURNSTILE_SECRET_KEY`
- [ ] `RESEND_API_KEY`
- [ ] `GEMINI_API_KEY`

## Build & Deploy (Vercel / Node)
1. Run `npm run build`
2. Configure environment variables in the hosting provider.
3. Start the production server using `npm run start`

## Required Owner Information
- [ ] Provide real doctor names and schedules.
- [ ] Provide real lab package prices.
- [ ] Update Google Maps Embed URL for Bagalur location.
