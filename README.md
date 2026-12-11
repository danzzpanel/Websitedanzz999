# NOVA ARCADE

NOVA ARCADE is a responsive, skill-based mini-game hub with a premium black-and-gold visual style. It is a safe arcade experience: **no betting, deposits, withdrawals, purchases, cash prizes, or redeemable points**.

## Included games
- Symbol Match — pair-finding puzzle
- Color Sequence — memory challenge
- Twenty-One Math — arithmetic challenge
- Card Memory — matching puzzle
- Dice Logic — target-sum arithmetic
- Reaction Rush — reaction-time challenge

## Run locally
1. Install Node.js 20 or newer.
2. In this folder, run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:3000`.

## Deploy to Vercel
1. Upload this project to a GitHub repository.
2. Import the repository in Vercel.
3. Deploy. The app works locally with device-only score history even without a database.

## Enable online leaderboard (optional)
1. Create a Supabase project.
2. Open the Supabase SQL Editor and run `supabase/schema.sql`.
3. In Vercel → Project Settings → Environment Variables, add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
4. Redeploy.

Keep the service-role key private. Never add the `SUPABASE_SERVICE_ROLE_KEY` to client-side code or expose it with a `NEXT_PUBLIC_` prefix.

## Notes
- Nickname and local score history are stored in the browser's localStorage.
- Online leaderboard is optional and uses Supabase through a server-side API route.
- This starter project does not include real-money features, gambling mechanics, or payments.
