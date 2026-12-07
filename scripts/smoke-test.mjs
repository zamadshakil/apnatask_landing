const origin = process.env.SITE_TEST_ORIGIN ?? "http://127.0.0.1:3091";
const expectedSiteOrigin = process.env.EXPECTED_SITE_ORIGIN ?? "https://apnatask.zamdevai.com";
const expectedAppOrigin = process.env.EXPECTED_APP_ORIGIN ?? "https://app.apnatask.pk";
const appIsLive = process.env.EXPECT_APP_LIVE === "true";
const indexingMode = process.env.SMOKE_EXPECT_INDEXING ?? "preview";
const legalApproved = process.env.SMOKE_EXPECT_LEGAL_APPROVED === "true";

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function fetchText(path) {
  const response = await fetch(`${origin}${path}`, { redirect: "manual" });
  assert(response.status === 200, `${path} returned ${response.status}`);
  return { response, text: await response.text() };
}

const routes = [
  "/",
  "/roman-urdu",
  "/coming-soon",
  "/roman-urdu/coming-soon",
  "/privacy",
  "/terms",
  "/safety",
  "/support",
  "/account-deletion",
  "/roman-urdu/privacy",
  "/roman-urdu/terms",
  "/roman-urdu/safety",
  "/roman-urdu/support",
  "/roman-urdu/account-deletion",
  "/robots.txt",
  "/sitemap.xml",
  "/manifest.webmanifest",
  "/og.png",
  "/favicon.svg",
];

for (const route of routes) await fetchText(route);

const english = await fetchText("/");
assert(english.text.includes('<html lang="en-PK" dir="ltr">'), "English document language is missing");
assert(english.text.includes("Get quotes for home services."), "English hero is missing from server HTML");
const expectedCustomerLink = appIsLive ? `${expectedAppOrigin}/?intent=post` : "/coming-soon?intent=customer";
const expectedProviderLink = appIsLive ? `${expectedAppOrigin}/?intent=provider` : "/coming-soon?intent=provider";
assert(english.text.includes(expectedCustomerLink), "Customer app intent link is missing");
assert(english.text.includes(expectedProviderLink), "Provider app intent link is missing");
assert(english.text.includes(`rel="canonical" href="${expectedSiteOrigin}"`), "English canonical is missing");
assert(english.text.includes('hrefLang="ur-Latn-PK"') || english.text.includes('hreflang="ur-Latn-PK"'), "Roman Urdu hreflang is missing");
if (indexingMode === "production") {
  assert(english.text.includes('content="index, follow"'), "Production home must be indexable");
} else {
  assert(english.text.includes('content="noindex, nofollow"'), "Preview build must be noindex");
}
assert(english.response.headers.get("x-frame-options") === "DENY", "X-Frame-Options is missing");
assert(english.response.headers.get("x-content-type-options") === "nosniff", "X-Content-Type-Options is missing");

const roman = await fetchText("/roman-urdu");
assert(roman.text.includes('<html lang="ur-Latn-PK" dir="ltr">'), "Roman Urdu document language is missing");
assert(roman.text.includes("Ghar ke kaam ke liye offers lein."), "Roman Urdu hero is missing from server HTML");
assert(!/[\u0600-\u06ff]/u.test(roman.text), "Roman Urdu route contains Arabic-script Urdu text");
assert(roman.text.includes(`rel="canonical" href="${expectedSiteOrigin}/roman-urdu"`), "Roman Urdu canonical is missing");
if (!appIsLive) {
  assert(roman.text.includes("/roman-urdu/coming-soon?intent=customer"), "Roman customer launch link is missing");
  assert(roman.text.includes("/roman-urdu/coming-soon?intent=provider"), "Roman provider launch link is missing");
}

const comingSoon = await fetchText("/coming-soon");
assert(comingSoon.text.includes('content="noindex, nofollow"'), "Coming-soon page must remain noindex");

const privacy = await fetchText("/privacy");
assert(privacy.text.includes('property="og:title" content="Privacy at ApnaTask | ApnaTask"'), "Privacy Open Graph title is not page-specific");
assert(privacy.text.includes(`property="og:url" content="${expectedSiteOrigin}/privacy"`), "Privacy Open Graph URL is not page-specific");
if (indexingMode === "production" && legalApproved) {
  assert(privacy.text.includes('content="index, follow"'), "Approved production privacy page must be indexable");
} else {
  assert(privacy.text.includes('content="noindex, nofollow"'), "Draft privacy page must remain noindex");
}

const robots = await fetchText("/robots.txt");
assert(
  indexingMode === "production" ? robots.text.includes("Allow: /") : robots.text.includes("Disallow: /"),
  "Robots policy does not match the expected indexing mode",
);

const og = await fetch(`${origin}/og.png`);
assert(og.headers.get("content-type")?.startsWith("image/png"), "Open Graph asset is not a PNG");
assert(Number(og.headers.get("content-length") ?? 0) > 100_000, "Open Graph asset is unexpectedly small");

const missing = await fetch(`${origin}/this-page-does-not-exist`);
assert(missing.status === 404, `Unknown route returned ${missing.status} instead of 404`);
assert((await missing.text()).includes("This page is not here."), "Unknown route is missing the branded 404");

console.log(`Smoke checks passed for ${routes.length} public assets and routes.`);
