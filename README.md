# Malabar Haven — Guruvayoor Pilgrimage Planner

A cinematic Kerala stay + pilgrimage planning website built around the original 300-frame scroll sequence.

## New pilgrimage features

- 1 Day Divine Kshethra Darshan
- 2 Day Divine Journey
- 3 Day Guruvayoor + Coast
- 4–7 Day flexible pilgrimage stay
- 8+ Day fully custom spiritual journey
- Kshethra Darshan clearly shown in package cards
- Separate image/illustration for each package
- Private vehicle selection: Sedan, SUV, Innova/Crysta, Tempo Traveller, Mini Bus
- Vehicle cost included in the enquiry estimate
- Guruvayoor Temple heritage/story section
- Traditional Guru + Vayu origin legend, clearly labelled as legend
- Little Lord / Unnikrishna devotional-art section
- Temple elephant tradition section
- Chavakkad coastal experience section
- Temple opening windows shown with a source note
- Hotels + Home Stays toggle
- Multiple hotels and rooms
- WhatsApp enquiry with stay, package, vehicle, dates, guests and requests
- Trust/security section

## Run locally — normal website

```powershell
python -m http.server 8000
```

Open:

`http://localhost:8000`

## Run with security headers + secure admin login

Use Node.js:

```powershell
$env:ADMIN_EMAIL="your-admin@example.com"
$env:ADMIN_PASSWORD="use-a-long-random-password"
node server.js
```

Open:

`http://localhost:8000`

The Node server adds CSP, anti-clickjacking, MIME sniffing protection, referrer/permissions policies, path traversal protection and an HttpOnly admin session endpoint.

## Important security limitation

No normal browser website can make its frontend HTML/CSS/JavaScript completely invisible in Chrome Inspect/DevTools. The browser must receive that code to render it. Obfuscation can make code harder to read, but it does not make secrets secure.

For a real public booking business, keep admin authentication, customer records, availability, pricing rules, database access and payment/third-party secrets on a server. Use HTTPS and a real database with authorization and audit logging.

## Pilgrimage content source notes

The Guruvayoor history, architecture, temple timings and festival information were based on current Kerala Tourism material. Traditional origin stories are explicitly labelled as legends/traditions rather than verified history.

The local SVG illustrations in `assets/temple/` are original project artwork created for this prototype; they are not photographs of the actual temple or deity.

## Production checklist

- Replace placeholder business contact/WhatsApp details.
- Replace illustrative package and vehicle prices with confirmed commercial prices.
- Confirm current temple timings, entry rules, rituals and darshan arrangements before publishing them as live information.
- Connect enquiries to a real backend/database.
- Add server-side rate limiting, CSRF protection where applicable, audit logs and account lockout.
- Deploy behind HTTPS.
