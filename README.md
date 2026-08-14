# InvoicePro AI

AI-powered invoice, quotation and receipt generator built for freelancers, agencies, shops and small businesses. Complete SaaS starter with dashboard, customer/product management, PDF-ready templates and an AI writing assistant.

**Live demo:** _add your deployed link here (Vercel/Netlify)_

---

## Screenshots

_Add screenshots here before listing — recommended shots:_
1. Landing page hero
2. Dashboard (revenue cards + charts)
3. Invoice creation screen
4. Invoice template gallery
5. AI Assistant screen
6. Mobile view

```
/screenshots
  01-landing.png
  02-dashboard.png
  03-invoice-create.png
  04-templates.png
  05-ai-assistant.png
  06-mobile.png
```

---

## Features

- AI Invoice Generator
- Professional PDF-ready Invoices
- Quotation Generator (convert quote → invoice in one click)
- Receipt Generator
- Automatic tax & discount calculation
- Customer management (billed / paid / pending tracking)
- Product & service catalog
- 5 invoice templates (Modern, Minimal, Corporate, Creative, Elegant)
- Dashboard analytics (revenue, invoice status, top customers, top services)
- AI Assistant — service descriptions, payment reminders, quote notes, thank-you messages
- Payment reminders via Copy / WhatsApp / Email
- Pricing page (Free / Pro / Business) — UI ready, Stripe integration pending
- Fully responsive — desktop sidebar, mobile bottom nav

## Tech stack

- React + TypeScript
- Tailwind CSS
- Recharts (analytics charts)
- Lucide React (icons)
- Client-side state (no backend required to run the demo)

## Getting started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Deploy the `dist` (or `build`) folder to Vercel, Netlify, or any static host.

## Environment variables

Only required once you connect real payments / a live AI provider:

```
STRIPE_SECRET_KEY=
STRIPE_PUBLISHABLE_KEY=
PDF_EXPORT_SERVICE_URL=
AI_PROVIDER_API_KEY=
```

## Roadmap / what a buyer would still need to do

- [ ] Wire up Stripe Checkout for Pro/Business plans
- [ ] Connect a real backend/database (currently uses in-memory demo data)
- [ ] Connect a real AI provider for the AI Assistant (currently uses smart templated responses)
- [ ] Add authentication
- [ ] Add real PDF export (currently a UI action)

## License

_Add your chosen license here before selling (e.g. proprietary — sold as a one-time code license)._

---

**Note for buyers:** This is a starter SaaS template with a fully designed, working front-end and demo data — not a running business with existing users or revenue. Ideal as a foundation to launch or white-label an invoicing product.
