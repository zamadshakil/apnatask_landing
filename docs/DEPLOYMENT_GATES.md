# ApnaTask landing deployment gates

This package is ready for a Vercel preview, but no production deployment or DNS
change should happen until each gate below is complete.

## Domains and Vercel

- Add `apnatask.zamdevai.com` to the landing Vercel project.
- Add `app.apnatask.pk` to the Expo web application deployment, not this project.
- Configure the DNS records exactly as Vercel reports; do not copy stale example values.
- Set `NEXT_PUBLIC_SITE_URL=https://apnatask.zamdevai.com`.
- Set `NEXT_PUBLIC_APP_URL=https://app.apnatask.pk`.
- Keep `NEXT_PUBLIC_APP_LIVE=false` until that app origin and both intent flows pass production smoke tests.
- Set `NEXT_PUBLIC_SITE_ENV=production` only on the production project.
- Keep `NEXT_PUBLIC_LEGAL_STATUS=draft` until counsel-approved copy replaces every draft.

## Legal and truthful publishing

- Pakistani counsel must approve privacy, terms, CNIC/KYC retention, deletion,
  provider classification, tax, liability, cross-border processing, and support terms.
- After replacing the draft policy content, review and change `legalCopyReady` in
  `src/content/infoPages.ts` in the same pull request. The build blocks an approved
  legal environment while that source-controlled flag remains false.
- Verify every product claim against a functioning production flow before indexing it.

## Email and support

- Create and test `support@apnatask.pk` and `privacy@apnatask.pk`.
- Configure MX, SPF, DKIM, and DMARC for the selected mail provider.
- Test replies, privacy requests, account-deletion requests, and escalation ownership.

## Installed-app handoff

The app declares `apnatask.pk` and `app.apnatask.pk` as associated domains. The
following files must be served only after the real identifiers are known:

- `/.well-known/apple-app-site-association` with the Apple Team ID and bundle IDs.
- `/.well-known/assetlinks.json` with the Android package names and release signing SHA-256 fingerprints.

Do not publish placeholder IDs: incorrect association files cause silent mobile
handoff failures and can associate links with the wrong application.

## Brand and release ownership

- Complete Pakistan and WIPO name/device-mark searches before filing or launch.
- Approve the master SVG, app-store icons, social card, and 16 px favicon on real devices.
- Run `npm run check` in preview and production/draft modes; GitHub CI does both.
- Require a reviewed pull request, successful Vercel preview, rollback owner, and final content sign-off.
