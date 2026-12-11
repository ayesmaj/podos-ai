"use client";

/**
 * GoogleAdsTag — the Google Ads tag (gtag.js), on public marketing pages only.
 *
 * What it does is published on /privacy and /cookies, which both read
 * src/content/legal.ts. Change that file FIRST if you change this one, or a
 * legal page starts saying something false.
 *
 *   - Private surfaces (admin, ops, client estimates and proposals) never load
 *     it: their URLs carry private ids that must not reach Google. Same list as
 *     the site chrome (isChromeless).
 *   - A browser that sends Global Privacy Control (the California opt-out
 *     signal) never loads it, so nothing at all goes to Google.
 *   - A browser whose time zone is in the EEA, the UK or Switzerland (Europe/*
 *     plus the EU zones outside it) never loads it either, so its IP address is
 *     not sent to Google (the same reason the fonts are self-hosted).
 *   - Consent Mode v2 backs the time-zone check up with Google's own IP
 *     geolocation: ad cookies default to denied in the EEA, the UK and
 *     Switzerland. There is no consent banner, so they stay denied there.
 *   - window.gtag is left in place for conversion events (e.g. a form submit).
 */

import Script from "next/script";
import { usePathname } from "next/navigation";
import { isChromeless } from "@/lib/site/chromeless";

const GOOGLE_ADS_ID = "AW-18408920292";

/** The EEA (EU + Iceland, Liechtenstein, Norway), the UK and Switzerland: ad cookies need opt-in consent there. */
const OPT_IN_REGIONS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV",
  "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH",
  // EU territory that geolocates under its own ISO code (outermost regions, Åland)
  "RE", "GP", "MQ", "GF", "YT", "MF", "AX",
];

// Google's own snippet, plus the consent defaults it needs before `config`, and the
// GPC and time-zone gates. The pasted snippet loaded gtm.js and had no `config`
// line, so it would never have sent anything.
const INIT = `(function () {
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

export default function GoogleAdsTag() {
  const pathname = usePathname();
  if (isChromeless(pathname)) return null;
  return (
    <Script id="google-ads-tag" strategy="afterInteractive">
      {INIT}
    </Script>
  );
}
