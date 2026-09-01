# ApnaTask landing site

Standalone, Vercel-ready public marketing site for `apnatask.zamdevai.com`. The Expo
customer/provider application remains separate at `app.apnatask.pk`, so public
SEO routes do not initialize authentication, maps, notifications, or app data.

## Local setup

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` when a non-default site or app origin is
needed. Preview environments should keep `NEXT_PUBLIC_SITE_ENV=preview` so
pages emit `noindex, nofollow`. Set it to `production` only on the approved
production Vercel project.

Keep `NEXT_PUBLIC_APP_LIVE=false` until the authenticated app origin is deployed
and verified. Launch CTAs then use localized, non-indexed coming-soon pages
instead of sending visitors to a broken app URL.

## Release gate

```bash
npm run check
```

Before a production promotion, confirm that the app accepts the documented
`intent=customer` and `intent=provider` values, legal drafts have counsel
approval, support mailboxes work, and the owner has reviewed every claim.
The source-controlled `legalCopyReady` gate intentionally makes a build fail
if an environment tries to mark the current draft legal copy as approved.

See [docs/DEPLOYMENT_GATES.md](docs/DEPLOYMENT_GATES.md) for the DNS, Vercel,
email, universal-link, legal, and brand checks that still require owner data.
