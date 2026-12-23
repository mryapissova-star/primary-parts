# PRIMARY PARTS — starter project

A Next.js starter for the PRIMARY PARTS storefront.

## Included
- Premium beige/burgundy responsive storefront
- Product search by brand, article and name
- Category filters
- XLSX/XLS/CSV import (expects column headers containing brand, article, name, category, price in Russian or English)
- VIN-required request form with optional VIN photo
- Telegram notification via server-side Bot API call

## Run locally
1. Install Node.js 20+
2. Run `npm install`
3. Copy `.env.example` to `.env.local`
4. Fill `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`
5. Run `npm run dev`

## Telegram setup
1. Create the bot with @BotFather.
2. Open the bot and send `/start`.
3. Obtain the administrator chat ID using a trusted Telegram bot/API workflow; do not publish it.
4. Add both values as Vercel Environment Variables (Project → Settings → Environment Variables).
5. Redeploy.

The token must only be stored in server environment variables. Never put it in browser code or commit it to GitHub.

## Deploy to Vercel
1. Create a GitHub repository named `primary-parts`.
2. Upload the contents of this folder to the repository root.
3. In Vercel choose Add New → Project and import the repository.
4. Add the environment variables above and deploy.

## Important MVP limitations
- Product imports currently live in browser memory and are not yet saved to a database.
- Product column matching is heuristic; verify the imported file before publishing prices.
- Admin authentication, durable product storage, customer reply routing, order statuses and VIN photo review need to be implemented before public production use.
- VIN format validation checks 17 characters and excludes I/O/Q; it does not prove vehicle identity or compatibility.
