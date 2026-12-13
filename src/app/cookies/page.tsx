/**
 * /cookies — cookie and browser-storage policy.
 *
 * The public pages run one ad tag (Google Ads, src/components/site/
 * GoogleAdsTag.tsx) and nothing else that stores data on a visitor's
 * device. Rather than pad it into a template, the page says so and lists
 * every item, so the claim can be checked rather than trusted.
 *
 * Written by the engineering team; NOT reviewed by counsel.
 */

import Link from "next/link";
import { buildMetadata } from "@/lib/seo/metadata";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import {
  HeroEditorial,
  ProseWithRail,
  MatrixTable,
  LimitsBlock,
  Section,
  SectionHead,
  RelatedRail,
} from "@/components/seo/sections";
import {
  POLICY_UPDATED,
  LEGAL_ENTITY,
  LEGAL_CONTACT,
  STORAGE_ITEMS,
  NOT_TRUE_OF_THIS_SITE,
} from "@/content/legal";

const PATH = "/cookies";
const TITLE = "Cookie Policy | PODOS AI";
const DESCRIPTION =
  "On public pages the only cookies are Google ad cookies, and none in the EEA, the UK or Switzerland or under Global Privacy Control. Every item is listed here.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const link = { color: "var(--brand-deep)", textDecoration: "underline" } as const;

export default function CookiesPage() {
  return (
    <main>
      <HeroEditorial
        code="LEGAL"
        category="Cookie policy"
        field="blueprint"
        title="On public pages, the only cookies are"
        accent="Google ad cookies"
        lede="The public pages load one ad script, the Google Ads tag, which stores cookies to measure our ads and build remarketing lists. Its cookies stay off for visitors in the EEA, the UK and Switzerland, and it never loads in a browser that sends Global Privacy Control, which is why there is no consent banner. Every item, including those for invited clients and staff, is listed below."
        crumbs={
          <Breadcrumbs
            crumbs={[
              { name: "Home", path: "/" },
              { name: "Cookie policy", path: PATH },
            ]}
          />
        }
        stats={[
          { value: "1", label: "Ad tag (Google Ads)" },
          { value: "0", label: "Analytics products" },
          { value: "7", label: "Items for clients and staff only" },
        ]}
      />

      <ProseWithRail
        id="summary"
        surface="canvas"
        rail={
          <div style={{ borderTop: "1px solid var(--edge-bright)", paddingTop: "1.25rem" }}>
            <p className="eyebrow">Verify it yourself</p>
            <p style={{ marginTop: "1rem", fontSize: "0.9rem", lineHeight: 1.65, color: "var(--ink-dim)" }}>
              Open your browser&apos;s developer tools, go to the Application or Storage tab, and
              look at Cookies and Local Storage for this domain while browsing any public page. You
              should see _gcl_au (plus other _gcl_ cookies if you came from one of our ads) and
              _gcl_ls, and nothing at all if you are in the EEA, the UK or Switzerland or your
              browser sends Global Privacy Control.
            </p>
            <p className="eyebrow" style={{ marginTop: "2rem" }}>
              Last updated {POLICY_UPDATED}
            </p>
          </div>
        }
      >
        <SectionHead eyebrow="Summary" title="Why there is no cookie banner" />
        <div style={{ marginTop: "1.5rem" }}>
          <p>
            Consent banners exist because the law in some places, the EEA, the UK and Switzerland
            in particular, requires opt-in consent before ad cookies are set. This site does not
            ask, so visitors there get no ad cookies at all. If their device uses a time zone there,
            the Google Ads tag does not load. If it does not, the tag loads without cookies, and
            Google still receives the page address, the page they came from, their browser details,
            whether they sent the enquiry form and, as with any web request, their IP address. A
            browser that sends Global Privacy Control never loads the tag, wherever it is. Most other visitors get the Google Ads tag
            and its cookies, which you can turn off at any time, as described below.
          </p>
          <p>
            Fonts are self-hosted and served from this domain rather than fetched from Google Fonts,
            so loading the typography makes no request to a third party. Outside the invite-only
            proposal portal, the only personal information that reaches us directly is what you
            deliberately type into the enquiry form and submit, plus the IP address it comes from,
            used only to limit repeated submissions — covered in the{" "}
            <Link href="/privacy" style={link}>
              privacy policy
            </Link>
            .
          </p>
        </div>
      </ProseWithRail>

      <MatrixTable
        id="storage"
        eyebrow="Full inventory"
        title="Every cookie and storage item this site uses"
        lede="The Google Ads tag sets the first four on public pages, except for visitors in the EEA, the UK and Switzerland and browsers that send Global Privacy Control. The rest exist only on private pages: the proposal portal for invited clients, and the internal staff pages. None of those is used for advertising."
        surface="paper"
        head={["Name", "Type", "Who it applies to", "What it does"]}
        rows={STORAGE_ITEMS.map((s) => [s.name, s.kind, s.scope, s.purpose])}
      />

      <ProseWithRail id="control" surface="canvas">
        <SectionHead eyebrow="Your control" title="Turning cookies off" />
        <div style={{ marginTop: "1.5rem" }}>
          <p>
            To keep the Google Ads tag off this site entirely, turn on Global Privacy Control in
            your browser. Some browsers, such as Brave and DuckDuckGo, send it by default; others
            need a setting or an extension. You can also block third-party cookies in your browser,
            or manage how Google personalises ads for you at myadcenter.google.com. Clearing site
            data for this domain removes the _gcl_ cookies and _gcl_ls.
          </p>
          <p>
            If you are an invited client or a staff member, clearing site data for this domain also
            signs you out of the proposal portal or the internal pages.
          </p>
          <p>
            Blocking cookies for this domain entirely will not affect the public site in any way —
            every page, table, and diagram works without them, because none of it depends on storage.
          </p>
        </div>
      </ProseWithRail>

      <LimitsBlock
        eyebrow="Stated plainly"
        title="What this site does not do"
        lede="The same list appears on the privacy policy, from the same source file, so the two pages cannot drift apart."
        items={NOT_TRUE_OF_THIS_SITE}
      />

      <Section surface="paper" width="content" pad="flow" id="contact">
        <SectionHead
          eyebrow="Contact"
          title="If this ever changes"
          lede={`The Google Ads tag was added in December 2026, and this page was updated before it went live. If we add any other technology that stores data on your device, we will update this page before it goes live and add a consent mechanism if one is required. Questions: ${LEGAL_CONTACT}.`}
        />
        <p className="eyebrow" style={{ marginTop: "2rem" }}>
          Last updated {POLICY_UPDATED} · {LEGAL_ENTITY}
        </p>
      </Section>

      <RelatedRail
        title="Related"
        surface="canvas"
        items={[
          { href: "/privacy", label: "LEGAL", title: "Privacy policy" },
          { href: "/terms", label: "LEGAL", title: "Terms of use" },
          { href: "/", label: "HOME", title: "PODOS AI" },
        ]}
      />
    </main>
  );
}
