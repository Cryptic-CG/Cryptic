# Cryptic website

The website for [cryptic.technology](https://cryptic.technology): the agency pages and five working demo sites, each with its own assistant.

Built with Next.js (App Router), React, TypeScript and Tailwind CSS.

## Run it

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # production build, includes type checking
npm start        # serve the production build
```

## Contact form

The form sends through Zoho Mail. Copy `.env.example` to `.env.local` and set `SMTP_PASSWORD` to a Zoho **app-specific password** (Zoho Accounts, Security, App Passwords). If your mailbox is in another Zoho region, change `SMTP_HOST`, for example to `smtp.zoho.eu` or `smtp.zoho.in`. Some paid Zoho plans use `smtppro.zoho.com`.

Until the password is set, the form tells visitors it cannot send and offers to open their message as an email instead. It never reports a message as sent when it was not.

The form has a hidden spam field and a basic per-server limit of 5 messages in 10 minutes. If spam becomes a problem, add a CAPTCHA or your host's firewall rules.

## Deploy to Vercel

1. Import this folder as a project, or run `vercel` inside it. Next.js is detected automatically.
2. Add the variables from `.env.example` under Settings, Environment Variables.
3. Check the preview address and send yourself a test message through the form.
4. Move the `cryptic.technology` domain to the new project. Leave the domain's MX records alone: they carry your Zoho email.

## Where things are

| Path | What it holds |
|---|---|
| `app/(site)` | Home, services, work, about, contact and Zeus pages |
| `app/(demo)/demos` | The five demo sites |
| `components/site` | Header, footer, hero and homepage sections |
| `components/demo` | Shared demo parts: notice bar, forms, chat button |
| `components/assistant.tsx` | The demo chat interface |
| `lib/assistants.ts` | What each assistant knows, and how it picks an answer |
| `lib/work.ts` | Names, text and colours for the portfolio |
| `app/globals.css` | Colours, type sizes and spacing |
| `public/work` | Screenshots of the demos. Retake them if a demo's first screen changes. |
| `public/photos/CREDITS.md` | Photographers and licence |

The demo assistants use fixed answers and run in the browser. They do not call an AI model, so they cost nothing to run.
