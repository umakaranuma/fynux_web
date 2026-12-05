# Fynux website

Next.js website for Fynux.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the email settings
npm run dev
```

Open http://localhost:3000.

## Where to change things

| What | File |
| --- | --- |
| Email, phone, WhatsApp, location, social links | `src/config/site.ts` |
| Contact form subjects | `src/config/contact.ts` |
| Website privacy policy | `src/app/privacy-policy/page.tsx` |
| Website terms | `src/app/terms/page.tsx` |
| App privacy policies | `public/<app-name>/` — see [docs/app-policies.md](docs/app-policies.md) |

## Contact form

Set `EMAIL_USER` and `EMAIL_PASS` (a Gmail App Password) locally in `.env.local` and in your hosting
provider's environment variables. Without them the form shows an error and offers the email address.
