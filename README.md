# Tamim Rahman — Developer Portfolio

Premium, data-driven personal portfolio built with **Next.js 14 (static export), TypeScript and Tailwind CSS**, plus an **Android app** wrapper (Capacitor) that GitHub Actions builds into an APK.

## Features
Dark/Light theme, English/Bangla UI, global search (Ctrl/Cmd+K), 20 filterable services with detail modals, 5 projects with case-study pages and honest statuses, work process, editable packages, testimonials (empty state until real ones exist), validated contact form, FAQ, blog with categories/tags/search/reading time, privacy and terms pages, 404 page, sitemap, robots, canonical URLs, JSON-LD.

## Edit your content (no component changes needed)
| What | File |
|---|---|
| Name, bio, social links, availability badge, USD rate | `src/content/site.ts` |
| Skills, process, FAQ, packages | `src/content/site.ts` |
| Services, availability labels, prices | `src/content/services.ts` (`priceBDT: null` = quote on request) |
| Projects & case studies | `src/content/projects.ts` |
| Blog posts (`published: true` to show) | `src/content/posts.ts` |

## Run locally
```bash
npm install
cp .env.example .env.local   # fill in what you have
npm run dev                  # http://localhost:3000
npm run build                # static site in ./out
```

## Contact form (honest by design)
**Default backend: FormSubmit.co (free, no account).** Submissions are emailed to tamimrahman852@gmail.com. One-time activation: submit the form once yourself, open the activation email from FormSubmit in your Gmail (check Spam) and click confirm. Until then the form shows the "could not be sent" message with email/WhatsApp fallback, never a fake success. After activation you can switch to the private random alias FormSubmit emails you and set it in `NEXT_PUBLIC_FORM_ENDPOINT` to hide your address from the endpoint URL.

The form never fakes success. Configure ONE of:
- `NEXT_PUBLIC_FORM_ENDPOINT` — e.g. a Formspree endpoint, or
- `NEXT_PUBLIC_WEB3FORMS_KEY` — a Web3Forms access key.

Without either, the form shows email/WhatsApp buttons (needs `NEXT_PUBLIC_CONTACT_EMAIL` / `NEXT_PUBLIC_WHATSAPP_NUMBER`). Spam protection: honeypot field + 30 s client throttle; add your provider's captcha/rate limiting for stronger protection.
On GitHub: Settings → Secrets and variables → Actions → **Variables** → add the `NEXT_PUBLIC_*` values (these are public by design; never put secrets in them).

## Visitor analytics
Set `NEXT_PUBLIC_UMAMI_WEBSITE_ID` (Umami Cloud, free, cookie-free). You then see visitors, countries, pages, devices and custom events (`cta_hire_me`, `click_upwork`, `click_whatsapp`, `click_email`, `service_opened`, `quote_requested`, `case_study_opened`, `form_submitted`) in your Umami dashboard. Nothing is tracked until the ID is set.

## Deploy
- **GitHub Pages**: Settings → Pages → Source: *GitHub Actions*. Workflow: `.github/workflows/pages.yml`.
- **Vercel / Netlify**: import the repo; leave `NEXT_PUBLIC_BASE_PATH` empty and set `NEXT_PUBLIC_SITE_URL`.

## Android APK
`.github/workflows/android-apk.yml` builds a debug-signed APK on every push to `main` and publishes it under **Releases** (also as a workflow artifact). Install it on a phone after allowing "install unknown apps".
Local build (needs Android Studio/SDK + JDK 17): `npm run android:sync && cd android && ./gradlew assembleDebug`.
For Play Store you need a release keystore — create one yourself and keep it out of Git.

## Not included (and why)
- **Admin dashboard / backend CMS**: a static export has no server. Upgrade path: move content files to Supabase tables with Row Level Security, add Supabase Auth, and a protected `/admin` route (switch hosting to Vercel with server runtime). Do not expose service-role keys in the frontend.
- **Screenshots, CV, profile photo, GitHub activity feed**: only real assets should be shown. Add images to `public/` and reference them in `projects.ts`; set `NEXT_PUBLIC_CV_URL` to show the CV button.
- **Prices**: left as "quote on request" until you set real numbers.

## Security
No secrets in the repo. `.env*` files are git-ignored. Rotate any token that has ever been pasted into a chat.
