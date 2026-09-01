export type MarketingLocale = "en" | "roman";

type Step = {
  number: string;
  stage: string;
  title: string;
  body: string;
  visualPrimary: string;
  visualSecondary: string;
};
type Feature = { label: string; title: string; body: string };
export type CategoryIcon = "plumbing" | "electrical" | "cleaning" | "ac" | "carpentry" | "painting" | "appliance";
type Category = { name: string; hint: string; slug: string; icon: CategoryIcon };
type Faq = { question: string; answer: string };
type MatchStage = { number: string; label: string; title: string; body: string };

export type MarketingContent = {
  locale: MarketingLocale;
  lang: string;
  localePath: string;
  alternatePath: string;
  alternateLabel: string;
  skip: string;
  nav: { how: string; trust: string; providers: string; open: string };
  hero: {
    eyebrow: string;
    lines: string[];
    body: string;
    customerCta: string;
    providerCta: string;
    trust: string[];
  };
  preview: {
    label: string;
    map: string;
    prompt: string;
    task: string;
    detail: string;
    action: string;
    offer: string;
    price: string;
    reviewed: string;
  };
  promise: { line: string; points: string[] };
  how: { eyebrow: string; title: string; body: string; steps: Step[]; cta: string };
  categories: {
    eyebrow: string;
    title: string;
    body: string;
    promptLabel: string;
    promptExample: string;
    promptCta: string;
    items: Category[];
  };
  control: { eyebrow: string; title: string; body: string; features: Feature[]; visuals: { primary: string; secondary: string; badge: string }[] };
  provider: {
    eyebrow: string;
    title: string;
    body: string;
    points: string[];
    cta: string;
    cardTitle: string;
    cardReason: string;
    cardDistance: string;
    cardBudget: string;
    cardArrival: string;
    cardFee: string;
    cardAction: string;
    availability: string;
    category: string;
    sampleLabel: string;
    mapLabel: string;
    radiusLabel: string;
    mapView: string;
    listView: string;
    matchCount: string;
    offerCount: string;
    whyLabel: string;
    previewLabel: string;
    previewAria: string;
  };
  matching: {
    eyebrow: string;
    title: string;
    body: string;
    factors: string[];
    note: string;
    centreTop: string;
    centreBottom: string;
    signalLabel: string;
    signalCount: string;
    stages: MatchStage[];
    reasonLabel: string;
    reason: string;
  };
  trust: { eyebrow: string; commitment: string; title: string; body: string; items: Feature[]; note: string };
  faq: { eyebrow: string; title: string; items: Faq[] };
  close: { line: string; title: string; body: string; customerCta: string; providerCta: string };
  footer: {
    product: string;
    company: string;
    legal: string;
    how: string;
    providers: string;
    trust: string;
    support: string;
    privacy: string;
    terms: string;
    deletion: string;
    note: string;
    copyright: string;
  };
};

const categories: Category[] = [
  { name: "Plumbing", hint: "Leaks & fittings", slug: "plumbing", icon: "plumbing" },
  { name: "Electrical", hint: "Power & wiring", slug: "electrical", icon: "electrical" },
  { name: "Cleaning", hint: "Home & deep clean", slug: "cleaning", icon: "cleaning" },
  { name: "AC repair", hint: "Cooling & service", slug: "ac-repair", icon: "ac" },
  { name: "Carpentry", hint: "Furniture & fixtures", slug: "carpentry", icon: "carpentry" },
  { name: "Painting", hint: "Rooms & touch-ups", slug: "painting", icon: "painting" },
  { name: "Appliance repair", hint: "Everyday machines", slug: "appliance-repair", icon: "appliance" },
];

const romanCategories: Category[] = [
  { name: "Plumbing", hint: "Leak aur fittings", slug: "plumbing", icon: "plumbing" },
  { name: "Electrical", hint: "Bijli aur wiring", slug: "electrical", icon: "electrical" },
  { name: "Cleaning", hint: "Home aur deep clean", slug: "cleaning", icon: "cleaning" },
  { name: "AC repair", hint: "Cooling aur service", slug: "ac-repair", icon: "ac" },
  { name: "Carpentry", hint: "Furniture aur fixtures", slug: "carpentry", icon: "carpentry" },
  { name: "Painting", hint: "Rooms aur touch-ups", slug: "painting", icon: "painting" },
  { name: "Appliance repair", hint: "Ghar ki machines", slug: "appliance-repair", icon: "appliance" },
];

export const marketingContent: Record<MarketingLocale, MarketingContent> = {
  en: {
    locale: "en",
    lang: "en-PK",
    localePath: "/",
    alternatePath: "/roman-urdu",
    alternateLabel: "Roman Urdu",
    skip: "Skip to content",
    nav: { how: "How it works", trust: "Trust & privacy", providers: "For providers", open: "Open ApnaTask" },
    hero: {
      eyebrow: "Designed for local work in Pakistan",
      lines: ["Local help.", "Clear choice.", "Work done."],
      body: "Post your task, receive private offers from relevant nearby providers, and choose the right person for the job.",
      customerCta: "Post a task",
      providerCta: "Become a provider",
      trust: ["Exact address stays private", "Compare offers yourself", "Cash after work"],
    },
    preview: {
      label: "Product preview · illustrative data",
      map: "Nearby help by category",
      prompt: "WHAT NEEDS FIXING?",
      task: "AC is leaking water",
      detail: "AC repair · Today",
      action: "Continue task",
      offer: "Private offer",
      price: "Rs 2,500 · 35 min",
      reviewed: "KYC-reviewed provider",
    },
    promise: {
      line: "Kaam ka sahi match.",
      points: ["Private until you choose", "Relevant nearby providers", "You decide who gets the job"],
    },
    how: {
      eyebrow: "One clear path",
      title: "From a problem at home to the right person for it.",
      body: "No public phone number, no long quote form, and no guessing who is available.",
      steps: [
        {
          number: "01",
          stage: "Describe",
          title: "Show what happened",
          body: "Type the problem or add photos. Review the details before anything is posted.",
          visualPrimary: "AC is leaking water",
          visualSecondary: "AC repair suggested",
        },
        {
          number: "02",
          stage: "Locate",
          title: "Pin where and when",
          body: "Choose the task location on the map. Your exact address stays hidden while providers offer.",
          visualPrimary: "DHA Phase 6",
          visualSecondary: "Exact address hidden",
        },
        {
          number: "03",
          stage: "Choose",
          title: "Compare private offers",
          body: "See prices, arrival estimates, experience, verified-work reviews, and clear match reasons.",
          visualPrimary: "Rs 2,500 · 35 min",
          visualSecondary: "Every offer stays comparable",
        },
      ],
      cta: "Describe your task",
    },
    categories: {
      eyebrow: "Everyday home services",
      title: "Choose a service—or just describe the problem.",
      body: "Start however feels easiest. ApnaTask helps shape the details before anything is posted.",
      promptLabel: "Not sure which service fits?",
      promptExample: "Describe it naturally — for example, “AC is dripping water.”",
      promptCta: "Describe the problem",
      items: categories,
    },
    control: {
      eyebrow: "Your task, your call",
      title: "Useful signals without taking the choice away.",
      body: "ApnaTask helps you compare. It does not hide offers or make the final decision for you.",
      features: [
        { label: "01 · Offers", title: "Private by design", body: "Each provider negotiates with you in a separate thread. Other bidders cannot see the conversation." },
        { label: "02 · Active work", title: "One status, always visible", body: "A compact home-screen card keeps the selected provider, next step, and task status close at hand." },
        { label: "03 · Reviews", title: "Planned for completed work", body: "The release design opens reviews only after a completed task and covers punctuality, communication, and workmanship." },
      ],
      visuals: [
        { primary: "Rs 2,500", secondary: "35 min", badge: "Private" },
        { primary: "Provider is on the way", secondary: "Next: Start work", badge: "12 min" },
        { primary: "Review after work", secondary: "Punctuality · Communication", badge: "Verified task only" },
      ],
    },
    provider: {
      eyebrow: "Built for skilled providers too",
      title: "Relevant nearby work. A quick way to offer.",
      body: "Approved providers set their categories, location, service radius, and availability. The opportunity feed starts with work that fits.",
      points: ["Approximate task location before selection", "Fast price and arrival-time offer", "Clear match reason and bid fee", "No hidden penalty for declining irrelevant work"],
      cta: "Apply as a provider",
      cardTitle: "Kitchen sink is leaking",
      cardReason: "Plumbing · nearby · available now",
      cardDistance: "2.4 km away",
      cardBudget: "Budget Rs 2,000–3,000",
      cardArrival: "Arrival 30–45 min",
      cardFee: "Bid fee today: Rs0",
      cardAction: "Send quick offer",
      availability: "Available",
      category: "PLUMBING",
      sampleLabel: "SAMPLE TASK",
      mapLabel: "Nearby matches",
      radiusLabel: "12 km radius",
      mapView: "Map",
      listView: "List",
      matchCount: "3 sample matches",
      offerCount: "2 active offers",
      whyLabel: "Why this appeared",
      previewLabel: "Product preview · sample task, not live activity",
      previewAria: "Illustrative provider opportunity",
    },
    matching: {
      eyebrow: "Relevant, not random",
      title: "Relevant first. Fair over time.",
      body: "Eligible tasks are matched using location, approved skills, availability, freshness, urgency, provider reliability, response saturation, and fair exposure.",
      factors: ["Category fit", "Distance", "Availability", "Freshness", "Reliability", "Fair exposure"],
      note: "Providers see a useful plain-language match reason. Customer privacy and the gameable scoring formula stay protected.",
      centreTop: "Right task",
      centreBottom: "Right provider",
      signalLabel: "MATCHING FLOW",
      signalCount: "3 clear stages",
      stages: [
        { number: "01", label: "Eligible", title: "Approved fit", body: "KYC, service category, zone and availability" },
        { number: "02", label: "Relevant", title: "Best context", body: "Distance, urgency, freshness and reliability" },
        { number: "03", label: "Balanced", title: "Fair dispatch", body: "Response saturation and fair exposure over time" },
      ],
      reasonLabel: "PLAIN-LANGUAGE REASON",
      reason: "Shown because you are an approved plumber, 2.4 km away, and available now.",
    },
    trust: {
      eyebrow: "Trust before conversion",
      commitment: "LAUNCH COMMITMENTS",
      title: "Built around your privacy and control.",
      body: "Four safeguards explain what is checked, what stays hidden, and who closes the work.",
      items: [
        { label: "Before offers", title: "Provider identity reviewed", body: "Phone, identity, service details, and coverage are reviewed before provider mode unlocks." },
        { label: "Until you choose", title: "Exact address stays private", body: "Other providers see an approximate locality—not your exact address or phone number." },
        { label: "After the work", title: "You confirm completion", body: "The task closes with your OTP or an auditable support override after the work." },
        { label: "Any time", title: "Help and safety controls", body: "Reporting, blocking, support, and verified-work reviews are required before public launch." },
      ],
      note: "ApnaTask is not an emergency service. For immediate safety, medical, fire, gas, or electrical danger, contact the appropriate emergency service directly.",
    },
    faq: {
      eyebrow: "Straight answers",
      title: "Before you post or offer.",
      items: [
        { question: "How does ApnaTask work?", answer: "A customer posts a task. Relevant nearby providers can send private offers. The customer compares the available options and selects one provider." },
        { question: "Can every provider see my exact address?", answer: "No. Providers see only an approximate area before selection. Your exact address and phone number are shared only with the selected provider." },
        { question: "How do I pay?", answer: "Payment is made in cash after the work. ApnaTask does not collect the customer’s service payment in the initial release." },
        { question: "How is completion confirmed?", answer: "The customer shares a completion OTP after checking the work. Support can override this only through an auditable process." },
        { question: "Who can become a provider?", answer: "Adults who complete phone verification, submit the required identity and service information, and receive KYC approval can unlock provider mode." },
        { question: "Does sending an offer cost anything?", answer: "The applicable bid charge is shown before submission. During the free-bid phase, the displayed fee is Rs0. Revisions, counteroffers, and chat remain free." },
        { question: "Where is ApnaTask available?", answer: "ApnaTask is designed for Pakistan. Actual coverage depends on approved, available providers in each category and area." },
      ],
    },
    close: {
      line: "Kaam ka sahi match.",
      title: "A clearer way to find local help—and a fairer way to offer it.",
      body: "Start as a customer. Unlock provider mode after verification and KYC review.",
      customerCta: "Post your first task",
      providerCta: "Offer your skills",
    },
    footer: {
      product: "Product", company: "Trust", legal: "Legal", how: "How it works", providers: "For providers", trust: "Safety & trust", support: "Support", privacy: "Privacy", terms: "Terms", deletion: "Account deletion",
      note: "Designed for Pakistan. Coverage depends on approved, available providers in each category and area.",
      copyright: "ApnaTask. All rights reserved.",
    },
  },
  roman: {
    locale: "roman",
    lang: "ur-Latn-PK",
    localePath: "/roman-urdu",
    alternatePath: "/",
    alternateLabel: "English",
    skip: "Content par jayein",
    nav: { how: "Kaise kaam karta hai", trust: "Trust aur privacy", providers: "Providers ke liye", open: "ApnaTask kholein" },
    hero: {
      eyebrow: "Pakistan ke local kaam ke liye design kiya gaya",
      lines: ["Kaam post karein.", "Offers compare karein.", "Bharosay se choose karein."],
      body: "Apna task share karein, qareebi relevant providers se private offers lein, aur jo aap ko theek lage usay select karein.",
      customerCta: "Task post karein",
      providerCta: "Provider banein",
      trust: ["Exact address private rehta hai", "Offers khud compare karein", "Payment kaam ke baad cash"],
    },
    preview: {
      label: "Product preview · misaali data",
      map: "Category ke mutabiq qareebi help",
      prompt: "KYA THEEK KARWANA HAI?",
      task: "AC se pani leak ho raha hai",
      detail: "AC repair · Aaj",
      action: "Task jari rakhein",
      offer: "Private offer",
      price: "Rs 2,500 · 35 min",
      reviewed: "KYC-reviewed provider",
    },
    promise: {
      line: "Kaam ka sahi match.",
      points: ["Choose karne tak private", "Relevant qareebi providers", "Job kisay mile, faisla aap ka"],
    },
    how: {
      eyebrow: "Ek seedha tareeqa",
      title: "Ghar ke maslay se us ke liye sahi insaan tak.",
      body: "Na public phone number, na lamba quote form, aur na yeh guess ke kaun available hai.",
      steps: [
        {
          number: "01",
          stage: "Batayein",
          title: "Masla dikhayein",
          body: "Masla type karein ya photos add karein. Post hone se pehle details review karein.",
          visualPrimary: "AC se pani leak ho raha hai",
          visualSecondary: "AC repair suggest hua",
        },
        {
          number: "02",
          stage: "Location",
          title: "Jagah aur waqt pin karein",
          body: "Map par task location choose karein. Offers aane tak exact address hidden rehta hai.",
          visualPrimary: "DHA Phase 6",
          visualSecondary: "Exact address hidden",
        },
        {
          number: "03",
          stage: "Choose",
          title: "Private offers compare karein",
          body: "Price, arrival estimate, experience, verified-work reviews aur clear match reasons dekhein.",
          visualPrimary: "Rs 2,500 · 35 min",
          visualSecondary: "Har offer asani se compare karein",
        },
      ],
      cta: "Apna task batayein",
    },
    categories: {
      eyebrow: "Rozmarra home services",
      title: "Service choose karein — ya bas masla bata dein.",
      body: "Jis tareeqay se asaan lage shuru karein. Post hone se pehle ApnaTask details set karne mein madad karta hai.",
      promptLabel: "Samajh nahi aa raha kaunsi service chahiye?",
      promptExample: "Seedhay alfaaz mein batayein — jaise, “AC se pani gir raha hai.”",
      promptCta: "Masla batayein",
      items: romanCategories,
    },
    control: {
      eyebrow: "Task aap ka, choice aap ki",
      title: "Useful maloomat, lekin final faisla aap ka.",
      body: "ApnaTask compare karne mein madad karta hai. Offers hide nahi karta aur aap ki jagah provider choose nahi karta.",
      features: [
        { label: "01 · Offers", title: "Har conversation private", body: "Har provider aap se alag thread mein baat karta hai. Doosray bidders conversation nahi dekh sakte." },
        { label: "02 · Active work", title: "Status hamesha samne", body: "Home screen ka compact card selected provider, next step aur task status ko nazdeek rakhta hai." },
        { label: "03 · Reviews", title: "Completed kaam ke liye planned", body: "Release design mein review completed task ke baad khulta hai aur punctuality, communication aur workmanship cover karta hai." },
      ],
      visuals: [
        { primary: "Rs 2,500", secondary: "35 min", badge: "Private" },
        { primary: "Provider raste mein hai", secondary: "Agla step: Kaam shuru", badge: "12 min" },
        { primary: "Kaam ke baad review", secondary: "Punctuality · Communication", badge: "Sirf verified task" },
      ],
    },
    provider: {
      eyebrow: "Skilled providers ke liye bhi",
      title: "Relevant qareebi kaam. Offer ka tez tareeqa.",
      body: "Approved providers apni categories, location, service radius aur availability set karte hain. Feed un tasks se shuru hoti hai jo fit hon.",
      points: ["Selection se pehle approximate task location", "Tez price aur arrival-time offer", "Clear match reason aur bid fee", "Irrelevant kaam decline karne par hidden penalty nahi"],
      cta: "Provider ke liye apply karein",
      cardTitle: "Kitchen sink leak ho raha hai",
      cardReason: "Plumbing · qareeb · abhi available",
      cardDistance: "2.4 km door",
      cardBudget: "Budget Rs 2,000–3,000",
      cardArrival: "Arrival 30–45 min",
      cardFee: "Aaj bid fee: Rs0",
      cardAction: "Quick offer bhejein",
      availability: "Available",
      category: "PLUMBING",
      sampleLabel: "SAMPLE TASK",
      mapLabel: "Qareebi matches",
      radiusLabel: "12 km radius",
      mapView: "Map",
      listView: "List",
      matchCount: "3 sample matches",
      offerCount: "2 active offers",
      whyLabel: "Yeh kyun nazar aaya",
      previewLabel: "Product preview · sample task, live activity nahi",
      previewAria: "Provider opportunity ka misaali preview",
    },
    matching: {
      eyebrow: "Relevant, random nahi",
      title: "Relevant tasks pehle, mauqay fair.",
      body: "Eligible tasks ko location, approved skills, availability, freshness, urgency, provider reliability, response saturation aur fair exposure se match kiya jata hai.",
      factors: ["Category fit", "Distance", "Availability", "Freshness", "Reliability", "Fair exposure"],
      note: "Provider ko simple match reason milta hai. Customer privacy aur game kiya ja sakne wala scoring formula protected rehta hai.",
      centreTop: "Sahi task",
      centreBottom: "Sahi provider",
      signalLabel: "MATCHING FLOW",
      signalCount: "3 clear stages",
      stages: [
        { number: "01", label: "Eligible", title: "Approved fit", body: "KYC, service category, zone aur availability" },
        { number: "02", label: "Relevant", title: "Behtar context", body: "Distance, urgency, freshness aur reliability" },
        { number: "03", label: "Balanced", title: "Fair dispatch", body: "Response saturation aur waqt ke sath fair exposure" },
      ],
      reasonLabel: "SEEDHA MATCH REASON",
      reason: "Aap approved plumber hain, 2.4 km door hain aur abhi available hain — is liye yeh task dikhaya gaya.",
    },
    trust: {
      eyebrow: "Conversion se pehle trust",
      commitment: "LAUNCH COMMITMENTS",
      title: "Aapki privacy aur control sab se pehle.",
      body: "Chaar safeguards batate hain ke kya check hota hai, kya hidden rehta hai aur kaam kaun close karta hai.",
      items: [
        { label: "Offers se pehle", title: "Provider identity review", body: "Provider mode se pehle phone, identity, service details aur coverage review hoti hai." },
        { label: "Aapke choose karne tak", title: "Exact address private", body: "Doosray providers ko approximate locality milti hai—exact address ya phone number nahi." },
        { label: "Kaam ke baad", title: "Completion aap confirm karein", body: "Task aapke OTP ya kaam ke baad auditable support override se close hota hai." },
        { label: "Kabhi bhi", title: "Help aur safety controls", body: "Public launch se pehle report, block, support aur verified-work reviews ka hona zaroori hai." },
      ],
      note: "ApnaTask emergency service nahi hai. Safety, medical, fire, gas ya electrical danger mein relevant emergency service se foran direct contact karein.",
    },
    faq: {
      eyebrow: "Seedhay jawab",
      title: "Task post ya offer karne se pehle.",
      items: [
        { question: "ApnaTask kaise kaam karta hai?", answer: "Customer task post karta hai. Qareebi relevant providers private offers bhejte hain. Customer offers compare karke ek provider select karta hai." },
        { question: "Kya har provider exact address dekh sakta hai?", answer: "Nahi. Selection se pehle providers ko sirf approximate area nazar aata hai. Exact address aur phone number sirf selected provider ko milta hai." },
        { question: "Payment kaise hoti hai?", answer: "Payment kaam ke baad cash mein hoti hai. Initial release mein customer ki service payment ApnaTask collect nahi karta." },
        { question: "Completion kaise confirm hoti hai?", answer: "Customer kaam check karne ke baad completion OTP share karta hai. Support sirf auditable process ke through override kar sakti hai." },
        { question: "Provider kaun ban sakta hai?", answer: "Jo adults phone verification complete karein, required identity aur service information submit karein, aur KYC approval hasil karein woh provider mode unlock kar sakte hain." },
        { question: "Offer bhejne ki fee hai?", answer: "Offer submit karne se pehle applicable bid charge clear dikhaya jata hai. Free-bid phase mein displayed fee Rs0 hoti hai. Revisions, counteroffers aur chat free rehte hain." },
        { question: "ApnaTask kahan available hai?", answer: "ApnaTask Pakistan ke liye design kiya gaya hai. Actual coverage har area aur category mein approved available providers par depend karti hai." },
      ],
    },
    close: {
      line: "Kaam ka sahi match.",
      title: "Local help dhoondhne aur apni skill offer karne ka zyada clear tareeqa.",
      body: "Customer ke taur par shuru karein. Verification aur KYC review ke baad provider mode unlock karein.",
      customerCta: "Pehla task post karein",
      providerCta: "Apni skill offer karein",
    },
    footer: {
      product: "Product", company: "Trust", legal: "Legal", how: "Kaise kaam karta hai", providers: "Providers ke liye", trust: "Safety aur trust", support: "Support", privacy: "Privacy", terms: "Terms", deletion: "Account deletion",
      note: "Pakistan ke liye design kiya gaya. Coverage har area aur category mein approved available providers par depend karti hai.",
      copyright: "ApnaTask. Tamam huqooq mehfooz.",
    },
  },
};
