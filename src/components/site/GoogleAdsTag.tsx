/**
 * GoogleAdsTag — the Google Ads tag (gtag.js), on public pages only.
 *
 * A plain inline <script> in the root layout's <head>, the form and place the
 * Google Ads install dialog gives (gtag/js + config; Google's newer default
 * snippet loads gtm.js without config instead, and both are supported). It
 * runs while the HTML is parsed, before React and the 3D homepage load, so
 * short visits and ad-click IDs are measured, and the tag ID is in the page
 * source. next/script does neither: afterInteractive injects the tag after
 * hydration, and in the App Router beforeInteractive ships inline code as data
 * that Next's runtime runs later.
 * Google's tag status counts real page loads and lags up to a day. A campaign
 * flagged "missing a Google tag" often just has no conversions in 28 days.
 *
 * What it does is published on /privacy and /cookies, which both read
 * src/content/legal.ts. Change that file FIRST if you change this one, or a
 * legal page starts saying something false. It loads nothing:
 *   - on private surfaces (admin, ops, client estimates and proposals), whose
 *     URLs carry private ids. Same prefixes as the site chrome, matched like
 *     isChromeless against location.pathname, once per full page load;
 *   - in a browser that sends Global Privacy Control (the California opt-out);
 *   - on a device whose time zone is in the EEA, the UK or Switzerland
 *     (Europe/* plus the EU zones outside it), so its IP never reaches Google.
 * Consent Mode v2 backs the time-zone check up with Google's IP geolocation:
 * ad cookies default to denied in the EEA, the UK and Switzerland, and with no
 * consent banner they stay denied. window.gtag stays for conversion events.
 */

import { CHROMELESS_PREFIXES } from "@/lib/site/chromeless";

declare global {
  interface Window {
    /** Defined by the loader below on public pages; undefined wherever the tag never loads. */
    gtag?: (...args: unknown[]) => void;
  }
}

const GOOGLE_ADS_ID = "AW-18408920292";

/** The EEA (EU + Iceland, Liechtenstein, Norway), the UK and Switzerland: ad cookies need opt-in consent there. */
const OPT_IN_REGIONS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV",
  "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH",
  // EU territory that geolocates under its own ISO code (outermost regions, Åland)
  "RE", "GP", "MQ", "GF", "YT", "MF", "AX",
];

// The Ads install dialog's snippet, plus the consent defaults it needs before `config`, and the
// private-path, GPC and time-zone gates. ES5 on purpose: it runs before any bundle.
const INIT = `(function () {
  var path = location.pathname, priv = ${JSON.stringify(CHROMELESS_PREFIXES)};
  for (var i = 0; i < priv.length; i++) if (path.indexOf(priv[i]) === 0) return;
  if (navigator.globalPrivacyControl === true) return;
  var tz = "";
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
  if (/^Europe\\//.test(tz) || /^(Atlantic\\/(Reykjavik|Canary|Madeira|Azores|Faroe)|Asia\\/(Nicosia|Famagusta)|Africa\\/Ceuta|Indian\\/(Reunion|Mayotte)|America\\/(Guadeloupe|Martinique|Cayenne|Marigot))$/.test(tz)) return;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("consent", "default", { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted", analytics_storage: "denied" });
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied", region: ${JSON.stringify(OPT_IN_REGIONS)} });
  gtag("set", "ads_data_redaction", true);
  gtag("js", new Date());
  gtag("config", "${GOOGLE_ADS_ID}");
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}";
  document.head.appendChild(s);
})();`;

/** Render inside the root layout's <head>. A Server Component: the script is in the HTML itself. */
export default function GoogleAdsTag() {
  return <script id="google-ads-tag" dangerouslySetInnerHTML={{ __html: INIT }} />;
}
