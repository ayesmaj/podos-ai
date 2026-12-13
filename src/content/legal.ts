/**
 * legal.ts — the factual basis for /privacy, /terms and /cookies.
 *
 * These are NOT marketing copy. Every row below was verified against the
 * code that actually runs, so the published policies describe real
 * behaviour rather than a template:
 *
 *   - src/app/api/investor-interest/route.ts  (the public enquiry form;
 *     fields, storage, and the two email paths)
 *   - src/lib/proposals/access.ts, src/app/e/**, src/app/client/**
 *     (the invite-only proposal portal: emailed one-time code, 7-day
 *     session cookie, view records, comments, choices, signature)
 *   - src/app/ops/**, src/lib/estimates/admin.ts, src/lib/ops/result.ts
 *     (staff cookies)
 *   - src/app/layout.tsx                      (next/font self-hosts, so
 *     no Google Fonts request leaves the visitor's browser)
 *   - src/components/site/PodosRack3D.tsx     (drei's "warehouse" preset
 *     fetches its lighting file from raw.githack.com)
 *   - src/components/site/GoogleAdsTag.tsx    (the one ad tag: public pages
 *     only; never loaded under Global Privacy Control or on an EEA/UK/CH time
 *     zone; ad cookies denied by Google's geolocation in the EEA/UK/CH)
 *   - src/components/invest/InvestorAccessFlow.tsx (the enquiry form: after a
 *     successful submit it sends the Google Ads conversion "PODOS enquiry
 *     form", which carries none of the form's fields)
 *
 * The Google Ads account matters too. Turning on enhanced conversions there
 * (account-wide or on the "PODOS enquiry form" action), or the Google tag's
 * "user-provided data" setting, lets the tag pick up the email address the
 * review and done screens show when the conversion fires. The rows below say
 * that never happens, so all of them stay off.
 *
 * If any of those change, update this file FIRST — the three pages read
 * from it, so a code change that is not reflected here becomes a false
 * statement on a legal page.
 *
 * IMPORTANT: written by the engineering team as an accurate description
 * of system behaviour. It has not been reviewed by counsel.
 */

/** Date /privacy and /cookies were last checked against the code. */
export const POLICY_UPDATED = "2026-12-12";

/**
 * Date /terms last changed — /terms only. It stays apart from POLICY_UPDATED
 * because the terms did not change when the privacy and cookie policies did
 * (and touching terms/page.tsx would move its sitemap lastmod for nothing).
 */
export const LEGAL_UPDATED = "2026-09-01";

export const LEGAL_ENTITY = "PODOS AI";
export const LEGAL_CONTACT = "info@podosai.com";

/**
 * Every field the investor-interest form sends, shown as the table on /privacy.
 * The form also sends `company: ""`, the anti-spam field (never filled in by
 * the form, never stored); the route silently drops a submission that fills
 * it. The acknowledgment tick box is checked in the browser and never sent.
 * scripts/check-investor-interest.mts fails if the route starts storing a
 * column beyond these fields (plus the fixed "invest-page" source label).
 */
export const COLLECTED_FIELDS: {
  field: string;
  required: string;
  why: string;
}[] = [
  { field: "Full name", required: "Required", why: "To know who the enquiry is from." },
  { field: "Email address", required: "Required", why: "How we reply to you." },
  { field: "Phone number", required: "Optional", why: "So we can call you, but only if you ask us to, for example when you reply to our email." },
  { field: "Indicated amount", required: "Required", why: "To understand the scale of the enquiry. It is not a commitment." },
  { field: "Individual or entity", required: "Required", why: "To route the enquiry correctly." },
  { field: "Accredited-investor answer", required: "Required", why: "Self-declared. We do not verify it and it grants no status." },
];

/** Third parties that receive data, and what each one gets. */
export const PROCESSORS: {
  name: string;
  role: string;
  data: string;
}[] = [
  {
    name: "Supabase",
    role: "Database that stores enquiries and the proposal portal's records",
    data: "Every enquiry field listed above, plus the submission timestamp. For invited clients: the verified email address, session and view records (times, browser type, referring page), the comments, choices and signature they submit, and the IP address used to request or enter an access code, kept to rate-limit those requests.",
  },
  {
    name: "FormSubmit / Resend",
    role: "Email delivery: enquiry notifications to our inbox, and one-time access codes to invited clients",
    data: "The enquiry fields, in the body of a notification email; or an invited client's email address and access code.",
  },
  {
    name: "Vercel",
    role: "Hosting and content delivery",
    data: "Standard server request data — IP address, user agent, requested URL — as any web host receives.",
  },
  {
    name: "Google (Google Ads)",
    role: "Measures how our Google ads perform, including which ads lead to an enquiry, and uses the signal that an enquiry was sent (never what was in it) to decide who sees our ads. Adds visitors to our remarketing lists, including a list of people who sent an enquiry, so Google can show them our ads on other sites and apps. Google also uses this data under its own privacy policy.",
    data: "Collected directly from your browser by the Google Ads tag when it runs on a public page: the page address, its title and the page you came from; your IP address; browser and device details (browser version, device model, operating-system version, screen size); ad-click identifiers; and the Google ad cookies listed on the cookie policy. When you send the enquiry form, the tag also tells Google that an enquiry was sent. Never anything you type into the enquiry form or the proposal portal.",
  },
  {
    name: "raw.githack.com",
    role: "Free file CDN that serves the lighting file for the 3D pod model on the homepage",
    data: "Your IP address, browser details and this site's address, as part of the file request your browser makes.",
  },
];

/** Where the Google Ads tag's cookies can be set (src/components/site/GoogleAdsTag.tsx). */
const GOOGLE_ADS_SCOPE =
  "Public pages, for visitors outside the EEA, the UK and Switzerland whose browser does not send Global Privacy Control";

/**
 * Browser storage actually used: the Google Ads tag's items on public pages,
 * then the proposal portal's and the staff pages' own. There is no analytics
 * product on this site.
 */
export const STORAGE_ITEMS: {
  name: string;
  kind: string;
  scope: string;
  purpose: string;
}[] = [
  {
    name: "_gcl_au",
    kind: "Cookie on this site, about 90 days",
    scope: GOOGLE_ADS_SCOPE,
    purpose: "Set by the Google Ads tag. Holds a random ID that Google uses to measure our ads and to add this browser to our remarketing lists.",
  },
  {
    name: "_gcl_aw and other _gcl_ cookies",
    kind: "Cookies on this site, about 90 days",
    scope: GOOGLE_ADS_SCOPE,
    purpose: "Set when you arrive from one of our Google ads. They hold that ad click's identifiers, so Google can tell which ad brought you.",
  },
  {
    name: "_gcl_ls",
    kind: "localStorage on this site, about 90 days",
    scope: GOOGLE_ADS_SCOPE,
    purpose: "Written by the Google Ads tag for the same ad measurement: counters for its own requests and an ID that links ad clicks across Google's ad domains.",
  },
  {
    name: "Google's ad cookies",
    kind: "Cookies on Google's own domains (google.com, doubleclick.net, googleadservices.com), such as NID, ar_debug, GCL_AW_P, GCL_AU_P and Conversion",
    scope: GOOGLE_ADS_SCOPE,
    purpose:
      "Google reads and sets these to measure our ads and to show them to people who visited this site. Google lists them and their lifetimes at business.safety.google/adscookies, and you can manage them at myadcenter.google.com.",
  },
  {
    name: "podos_proposal_session",
    kind: "Cookie, 7 days",
    scope: "Invited clients only (proposal links)",
    purpose: "Keeps you signed in to a proposal you were invited to, after you verify your email address.",
  },
  {
    name: "podos:wsp:<proposal id>",
    kind: "localStorage",
    scope: "Invited clients only (proposal configurator)",
    purpose: "A copy of your configurator choices so they survive a reload. The copy on our server is the record.",
  },
  {
    name: "podos_admin_session",
    kind: "Cookie, 12 hours",
    scope: "Staff only (/ops)",
    purpose: "Keeps staff signed in to the internal pages.",
  },
  {
    name: "podos_admin_result, podos_asset_result, podos_release, podos_new_invite",
    kind: "Cookies, 5 to 10 minutes",
    scope: "Staff only (/ops)",
    purpose: "Show a staff member the result of an action once, then expire.",
  },
];

/** Stated plainly so the pages and the product cannot disagree. */
export const NOT_TRUE_OF_THIS_SITE = [
  "No analytics product runs on this site — no Google Analytics, Plausible, PostHog, Segment, or similar.",
  "The Google Ads tag is the only advertising tag. There are no social-media pixels (Meta, LinkedIn, X, TikTok).",
  "No ad cookies are set for visitors in the EEA, the UK or Switzerland, and the Google Ads tag never loads in a browser that sends Global Privacy Control, so no cookie banner is shown.",
  "Fonts are self-hosted and served from this domain, so viewing a page makes no request to Google Fonts.",
  "Nothing you type into the enquiry form or the proposal portal is given to Google or any other advertiser, and we never sell or rent it.",
  "There are no public accounts: only clients we invite to a proposal (with an emailed code) and our staff sign in. We keep no profile of public visitors ourselves; Google keeps remarketing lists of visitors for our ads.",
];
