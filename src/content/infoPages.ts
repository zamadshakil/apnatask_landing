import type { MarketingLocale } from "@/content/marketing";
import { contactEmail } from "@/lib/contact";

export type InfoSlug = "privacy" | "terms" | "safety" | "account-deletion" | "support";
type InfoSection = { title: string; paragraphs: string[]; bullets?: string[] };
export type InfoPageCopy = {
  title: string;
  description: string;
  eyebrow: string;
  draft?: string;
  sections: InfoSection[];
  back: string;
  alternate: string;
};

// Counsel must replace the draft policy copy and explicitly flip this reviewed
// source-controlled gate before a deployment may accept `LEGAL_STATUS=approved`.
export const legalCopyReady = false;

export const infoPages: Record<MarketingLocale, Record<InfoSlug, InfoPageCopy>> = {
  en: {
    privacy: {
      title: "Privacy at ApnaTask",
      description: "How ApnaTask is designed to handle account, task, location, messaging, provider, and support information.",
      eyebrow: "Privacy",
      draft: "Pre-launch policy summary. Final retention periods and legal terms require Pakistani counsel approval before public launch.",
      sections: [
        { title: "What the product needs", paragraphs: ["ApnaTask uses account and phone-verification information, customer task details, map-selected locations, private offers and messages, provider service details, and support records to operate the marketplace."], bullets: ["Provider KYC documents are separated from ordinary business data.", "Analytics must exclude raw addresses, messages, phone numbers, CNIC data, photographs, and search text.", "Payment and credit records are kept as auditable ledger entries when charging is enabled."] },
        { title: "Location privacy", paragraphs: ["Before a customer selects a provider, eligible providers see only a privacy-displaced task location or approximate locality. The selected provider receives the exact task address and customer phone only when required to perform the work."] },
        { title: "Use, access, and retention", paragraphs: ["Information is used to authenticate users, match relevant tasks, moderate abuse, deliver notifications, support transactions, resolve disputes, and meet legal obligations. Access must be limited by role, recorded for sensitive data, and removed when no longer required."], bullets: ["Raw KYC documents use separate encrypted storage and narrow reviewer access.", "Support or legal holds may delay deletion of specific records.", "Cross-border processing remains subject to legal approval and disclosed service regions."] },
        { title: "Your choices", paragraphs: ["Users can manage consent, report or block another user, request an account export, and request account deletion. Contact support for a privacy request while the in-app controls are being prepared."], bullets: [`Email: ${contactEmail}`, "Do not email CNIC images, completion codes, passwords, or payment credentials."] },
      ], back: "Back to ApnaTask", alternate: "Roman Urdu",
    },
    terms: {
      title: "Terms of Use",
      description: "The intended operating rules for customers and providers using the ApnaTask marketplace.",
      eyebrow: "Legal",
      draft: "Pre-launch product draft—not final legal terms. Counsel approval is required before any public marketplace launch.",
      sections: [
        { title: "Marketplace role", paragraphs: ["ApnaTask connects customers with independent service providers. It does not employ providers or guarantee that a provider, task, price, arrival estimate, or outcome will meet every expectation."] },
        { title: "Accounts and eligibility", paragraphs: ["Users must be 18 or older and provide accurate account information. Provider mode requires phone verification, required identity and service information, and KYC approval. Accounts may be limited for fraud, abuse, safety, or legal reasons."] },
        { title: "Tasks, offers, and payment", paragraphs: ["Customers are responsible for describing lawful work accurately and choosing a provider. Providers are responsible for sending accurate offers and performing accepted work safely. Service payment is made in cash after the work in the initial release."], bullets: ["Any bid fee is shown before submission.", "During the free-bid phase the displayed fee is Rs0.", "Credits are non-withdrawable and non-transferable service credits, not cash or an investment."] },
        { title: "Safety and acceptable use", paragraphs: ["Users must not share prohibited content, impersonate others, misuse personal data, manipulate reviews, harass users, or use ApnaTask for unlawful or immediately dangerous work. Reports and disputes may be reviewed using auditable account, task, and message records."] },
        { title: "Completion and disputes", paragraphs: ["Customers confirm completed work using a completion OTP. Support may override completion only through an auditable process. Refund, liability, tax, dispute, provider-classification, and governing-law clauses must be finalized by counsel before launch."] },
      ], back: "Back to ApnaTask", alternate: "Roman Urdu",
    },
    safety: {
      title: "Safety and trust",
      description: "The privacy, provider-review, task-moderation, completion, reporting, and support controls required for ApnaTask's public release.",
      eyebrow: "Trust",
      draft: "Pre-launch safety design. Every control described here remains a release requirement until implementation and end-to-end testing are complete.",
      sections: [
        { title: "Before a task is visible", paragraphs: ["The release design requires automated checks for contact information, spam, unsafe content, and duplication. Uncertain or high-risk cases must be held for manual review before entering provider discovery."] },
        { title: "Before a provider can offer", paragraphs: ["Public provider mode will require phone verification and manual KYC review covering identity, service categories, and service area. KYC review reduces risk but is not a guarantee of conduct or workmanship."] },
        { title: "While choosing and working", paragraphs: ["The release design keeps exact customer location and phone details hidden from unselected providers. Offers and negotiation threads are private. After selection, the active-task view must keep status, contact, reporting, support, and completion confirmation close at hand."] },
        { title: "When something goes wrong", paragraphs: ["Report, block, and in-app support-ticket controls are public-release gates and are still being implemented and tested. Preserve task details and communicate in the app when possible so support can retain an auditable record once these controls are live."], bullets: ["For immediate safety, medical, fire, gas, or electrical danger, contact the appropriate emergency service directly.", "ApnaTask is not an emergency-response service."] },
      ], back: "Back to ApnaTask", alternate: "Roman Urdu",
    },
    "account-deletion": {
      title: "Account deletion",
      description: "How to request deletion of an ApnaTask account and what happens to related records.",
      eyebrow: "Account controls",
      draft: "The in-app deletion control must be verified before store submission. Until then, support handles test-account requests.",
      sections: [
        { title: "Request deletion", paragraphs: [`When the option is available, open Account in ApnaTask, select Privacy, and choose Delete account. For a pre-launch test account, email ${contactEmail} from the phone/account owner’s contact channel and ask for account deletion.`], bullets: ["Do not include your password, OTP, CNIC images, or payment credentials.", "Support may ask for a safe account-ownership check."] },
        { title: "What deletion covers", paragraphs: ["ApnaTask removes or de-identifies profile information and data that is no longer required to operate, secure, or legally account for the service. Some transaction, fraud, dispute, tax, safety, or audit records may be retained for an approved period where required."] },
        { title: "Provider and KYC records", paragraphs: ["Raw KYC documents follow a separate, legally approved retention and deletion workflow. Access remains restricted and logged while any required hold applies."] },
      ], back: "Back to ApnaTask", alternate: "Roman Urdu",
    },
    support: {
      title: "Get support",
      description: "Contact ApnaTask about an account, task, provider application, safety concern, privacy request, or product issue.",
      eyebrow: "Support",
      draft: "Pre-launch support information. Public email and in-app support must be verified before launch.",
      sections: [
        { title: "Use in-app support first", paragraphs: ["An in-app ticket can attach the correct account and task context without putting private information into ordinary email. When available, open Support from Account and choose the relevant task."] },
        { title: "Pre-launch contact", paragraphs: [`For current preview or testing issues, email ${contactEmail}. For privacy and account-deletion requests, email ${contactEmail}.`], bullets: ["Never email an OTP, password, full payment credential, or CNIC image.", "Include only the minimum details needed to identify the issue."] },
        { title: "Emergencies", paragraphs: ["ApnaTask support is not an emergency line. For immediate safety, medical, fire, gas, or electrical danger, contact the appropriate emergency service directly."] },
      ], back: "Back to ApnaTask", alternate: "Roman Urdu",
    },
  },
  roman: {
    privacy: {
      title: "ApnaTask par privacy",
      description: "ApnaTask account, task, location, messaging, provider aur support information ko kis tarah handle karne ke liye design hua hai.",
      eyebrow: "Privacy",
      draft: "Pre-launch policy summary. Public launch se pehle final retention periods aur legal terms ke liye Pakistani counsel approval zaroori hai.",
      sections: [
        { title: "Product ko kya chahiye", paragraphs: ["Marketplace chalane ke liye ApnaTask account aur phone verification, customer task details, map-selected location, private offers aur messages, provider service details aur support records use karta hai."], bullets: ["Provider KYC documents ordinary business data se alag rehte hain.", "Analytics raw address, messages, phone number, CNIC data, photos aur search text collect nahi karegi.", "Charging enable hone par payment aur credit records auditable ledger mein rehte hain."] },
        { title: "Location privacy", paragraphs: ["Customer ke provider choose karne se pehle eligible providers ko privacy-displaced task location ya approximate locality milti hai. Selected provider ko kaam ke liye zaroori exact address aur phone number baad mein milta hai."] },
        { title: "Use, access aur retention", paragraphs: ["Information authentication, relevant matching, abuse moderation, notifications, transactions, disputes aur legal obligations ke liye use hoti hai. Sensitive access role ke mutabiq limited aur recorded hona chahiye."], bullets: ["Raw KYC documents separate encrypted storage mein rehte hain.", "Support ya legal hold kuch records ki deletion delay kar sakta hai.", "Cross-border processing legal approval aur disclosed regions ke mutabiq hogi."] },
        { title: "Aap ki choices", paragraphs: ["User consent manage, report ya block, account export aur deletion request kar sakta hai. In-app controls tayyar hone tak privacy request ke liye support se contact karein."], bullets: [`Email: ${contactEmail}`, "Email mein CNIC images, completion code, password ya payment credentials na bhejein."] },
      ], back: "ApnaTask par wapas", alternate: "English",
    },
    terms: {
      title: "Terms of Use",
      description: "ApnaTask marketplace use karne wale customers aur providers ke intended operating rules.",
      eyebrow: "Legal",
      draft: "Pre-launch product draft—final legal terms nahi. Public launch se pehle counsel approval zaroori hai.",
      sections: [
        { title: "Marketplace ka role", paragraphs: ["ApnaTask customers ko independent service providers se connect karta hai. ApnaTask providers ko employ nahi karta aur provider, task, price, arrival estimate ya outcome ki guarantee nahi deta."] },
        { title: "Accounts aur eligibility", paragraphs: ["Users 18 saal ya us se zyada hon aur sahi account information dein. Provider mode ke liye phone verification, required identity aur service information, aur KYC approval chahiye."] },
        { title: "Tasks, offers aur payment", paragraphs: ["Customer lawful kaam sahi describe aur provider khud choose karta hai. Provider accurate offer bhejta aur accepted kaam safely karta hai. Initial release mein service payment kaam ke baad cash hoti hai."], bullets: ["Bid fee submit karne se pehle dikhai jati hai.", "Free-bid phase mein displayed fee Rs0 hai.", "Credits non-withdrawable, non-transferable service credits hain; cash ya investment nahi."] },
        { title: "Safety aur acceptable use", paragraphs: ["Prohibited content, impersonation, personal-data misuse, review manipulation, harassment aur illegal ya foran dangerous work allowed nahi." ] },
        { title: "Completion aur disputes", paragraphs: ["Customer completion OTP se kaam confirm karta hai. Support sirf auditable process se override kar sakti hai. Final liability, tax, dispute aur law clauses launch se pehle counsel approve karega."] },
      ], back: "ApnaTask par wapas", alternate: "English",
    },
    safety: {
      title: "Safety aur trust",
      description: "ApnaTask public release ke liye required privacy, provider review, task moderation, completion, reporting aur support controls.",
      eyebrow: "Trust",
      draft: "Pre-launch safety design. Yahan bataye gaye har control ko public release se pehle implement aur end-to-end test karna zaroori hai.",
      sections: [
        { title: "Task visible hone se pehle", paragraphs: ["Release design contact information, spam, unsafe content aur duplication ke automated checks require karta hai. Uncertain ya high-risk case provider discovery se pehle manual review ke liye hold hona chahiye."] },
        { title: "Provider offer se pehle", paragraphs: ["Public provider mode ke liye phone verification aur identity, service category aur service area ki manual KYC review required hogi. KYC risk kam karti hai, conduct ya workmanship guarantee nahi karti."] },
        { title: "Choose aur work karte waqt", paragraphs: ["Release design unselected providers se exact location aur phone hidden rakhta hai. Offers aur negotiation private hain. Selection ke baad active-task view mein status, contact, report, support aur completion nazdeek honay chahiye."] },
        { title: "Masla ho to", paragraphs: ["Report, block aur in-app support-ticket controls public-release gates hain aur abhi implement aur test ho rahe hain. Jahan mumkin ho app mein baat karein taake controls live honay par support ke paas auditable record rahe."], bullets: ["Immediate safety, medical, fire, gas ya electrical danger mein relevant emergency service se direct contact karein.", "ApnaTask emergency-response service nahi."] },
      ], back: "ApnaTask par wapas", alternate: "English",
    },
    "account-deletion": {
      title: "Account deletion",
      description: "ApnaTask account delete karne ki request aur related records ke saath kya hota hai.",
      eyebrow: "Account controls",
      draft: "Store submission se pehle in-app deletion control verify hona zaroori hai. Filhal support test-account requests handle karti hai.",
      sections: [
        { title: "Deletion request", paragraphs: [`Option available ho to app mein Account kholein, Privacy mein jayein aur Delete account chunein. Pre-launch test account ke liye ${contactEmail} ko account owner ke contact channel se email karein.`], bullets: ["Password, OTP, CNIC image ya payment credential na bhejein.", "Support safe ownership check mang sakti hai."] },
        { title: "Deletion mein kya shamil hai", paragraphs: ["Profile information aur woh data remove ya de-identify hota hai jo service, security ya legal accounting ke liye zaroori nahi. Transaction, fraud, dispute, tax, safety ya audit records approved period tak reh sakte hain."] },
        { title: "Provider aur KYC records", paragraphs: ["Raw KYC documents separate, legally approved retention aur deletion workflow follow karte hain. Required hold ke dauran access restricted aur logged rehta hai."] },
      ], back: "ApnaTask par wapas", alternate: "English",
    },
    support: {
      title: "Support hasil karein",
      description: "Account, task, provider application, safety, privacy ya product issue ke liye ApnaTask se contact karein.",
      eyebrow: "Support",
      draft: "Pre-launch support information. Public email aur in-app support ko launch se pehle verify karna zaroori hai.",
      sections: [
        { title: "Pehle in-app support", paragraphs: ["In-app ticket sahi account aur task context attach kar sakti hai, private maloomat ko ordinary email mein daale baghair. Option available ho to Account mein Support kholein aur apna task chunein."] },
        { title: "Pre-launch contact", paragraphs: [`Preview ya testing issue ke liye ${contactEmail} email karein. Privacy aur account deletion ke liye ${contactEmail} use karein.`], bullets: ["OTP, password, full payment credential ya CNIC image kabhi email na karein.", "Sirf issue samajhne ke liye minimum details dein."] },
        { title: "Emergencies", paragraphs: ["ApnaTask support emergency line nahi. Immediate safety, medical, fire, gas ya electrical danger mein relevant emergency service se direct contact karein."] },
      ], back: "ApnaTask par wapas", alternate: "English",
    },
  },
};
