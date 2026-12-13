/**
 * /privacy — privacy policy.
 *
 * Every statement here is derived from src/content/legal.ts, which was
 * written against the code that actually runs. Do not add a practice
 * here that the site does not perform, and do not remove one it does.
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
  COLLECTED_FIELDS,
  PROCESSORS,
  NOT_TRUE_OF_THIS_SITE,
} from "@/content/legal";

const PATH = "/privacy";
const TITLE = "Privacy Policy | PODOS AI";
const DESCRIPTION =
  "What PODOS AI collects, why, who processes it, and how to have it deleted. One Google Ads tag, no analytics, and nothing you type into the form given to advertisers.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const link = { color: "var(--brand-deep)", textDecoration: "underline" } as const;

const TOC = [
  ["#scope", "Scope"],
  ["#what-we-collect", "What we collect"],
  ["#why", "Why we collect it"],
  ["#processors", "Who else receives it"],
  ["#retention", "How long we keep it"],
  ["#rights", "Your choices"],
  ["#limitations", "What this site does not do"],
  ["#contact", "Contact"],
];

export default function PrivacyPage() {
  return (
    <main>
      <HeroEditorial
        code="LEGAL"
        category="Privacy policy"
        field="blueprint"
        title="What we collect, and"
        accent="what we don't"
        lede={`${LEGAL_ENTITY} runs one public enquiry form, an invite-only proposal portal for clients, and one ad tag, the Google Ads tag. This page describes what each one collects and where it goes.`}
        crumbs={
          <Breadcrumbs
            crumbs={[
              { name: "Home", path: "/" },
              { name: "Privacy policy", path: PATH },
            ]}
          />
        }
        stats={[
          { value: "1", label: "Public enquiry form" },
          { value: "1", label: "Ad tag (Google Ads)" },
          { value: "0", label: "Analytics products" },
        ]}
      />

      <ProseWithRail
        id="scope"
        surface="canvas"
        rail={
          <div style={{ borderTop: "1px solid var(--edge-bright)", paddingTop: "1.25rem" }}>
            <p className="eyebrow">On this page</p>
            <ul style={{ listStyle: "none", marginTop: "1rem", display: "grid", gap: "0.6rem" }}>
              {TOC.map(([href, label]) => (
                <li key={href}>
                  <a href={href} style={{ ...link, fontSize: "0.9rem", textDecoration: "none" }}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="eyebrow" style={{ marginTop: "2rem" }}>
              Last updated {POLICY_UPDATED}
            </p>
          </div>
        }
      >
        <SectionHead eyebrow="Scope" title="What this policy covers" />
        <div style={{ marginTop: "1.5rem" }}>
          <p>
            This policy covers <strong>www.podosai.com</strong>, including its enquiry form and the
            invite-only proposal portal. It does
            not cover any separate agreement you may later sign with {LEGAL_ENTITY}, or any document
            room or offering process, which would be governed by their own terms.
          </p>
          <p>
            {LEGAL_ENTITY} is an early-stage company. There are no public accounts on this site.
            Clients we invite to a proposal verify their email address with a one-time code and get
            a 7-day session; for those proposals we record when they are opened and acted on
            (session and view times, browser type, referring page, and the IP address used to
            request or enter an access code) and keep the comments, choices
            and signature a client submits. Our staff sign in to internal pages. Otherwise, personal
            information reaches us directly only when you submit the enquiry form: what you typed
            into it, plus your IP address, which is used only to limit repeated submissions.
            Separately, the Google Ads tag sends Google information about your visit, including
            whether you sent the enquiry form, described under{" "}
            <a href="#processors" style={link}>
              who else receives your information
            </a>
            .
          </p>
        </div>
      </ProseWithRail>

      <MatrixTable
        id="what-we-collect"
        eyebrow="Collection"
        title="Every field the form sends"
        lede="These are all the fields the form sends, apart from an always-empty anti-spam field explained under why we collect it. Like any web request, a submission also carries your IP address, used only to limit repeated submissions. The acknowledgment box on the last step is never sent. What the Google Ads tag sends to Google is listed under who else receives your information, below."
        surface="paper"
        head={["Field", "Required?", "Why it is asked"]}
        rows={COLLECTED_FIELDS.map((f) => [f.field, f.required, f.why])}
      />

      <ProseWithRail id="why" surface="canvas">
        <SectionHead eyebrow="Purpose" title="Why we collect it, and what we do with it" />
        <div style={{ marginTop: "1.5rem" }}>
          <p>
            We use what you submit to reply to your enquiry and to keep an internal record of who
            contacted us and when. That is the entire purpose of your answers: we do not put them
            into advertising audiences, we do not enrich them against data brokers, and we do not
            sell, rent, or share them with anyone for their own marketing. Sending the form itself is
            different: the Google Ads tag tells Google that an enquiry was sent from your browser.
            That signal carries none of your answers, just a fixed value of 1 US dollar plus the
            visit details every request from the tag carries, listed under{" "}
            <a href="#processors" style={link}>
              who else receives your information
            </a>
            . Google uses it to show us which of our ads bring enquiries, to decide who sees our ads,
            and to add your browser to a remarketing list of people who enquired.
          </p>
          <p>
            The accredited-investor question is self-declared. We do not verify your answer, and
            answering it does not make you an accredited investor, does not create any relationship
            between us, and does not entitle you to participate in anything. Submitting the form is
            an expression of interest only — it is not an offer, not an agreement, and not binding
            on either side. The{" "}
            <Link href="/terms" style={link}>
              terms of use
            </Link>{" "}
            explain that boundary in full.
          </p>
          <p>
            Each submission also carries an anti-spam field that the form always leaves empty. If it
            arrives filled in, the submission is discarded as automated spam, which never happens to
            a genuine submission. More than five submissions within a minute from the same IP
            address may also be refused with an error; for that limit the server keeps your IP
            address only in its working memory, never with your enquiry, until it restarts. The
            server also checks that your name, email address and amount are filled in and valid
            before it accepts an enquiry. Beyond these checks, nothing about you is decided
            automatically from your answers; what Google does with the signal that you sent the
            form is described at the start of this section.
          </p>
        </div>
      </ProseWithRail>

      <MatrixTable
        id="processors"
        eyebrow="Third parties"
        title="Who else receives your information"
        lede="We use ordinary infrastructure vendors to store enquiries and proposal records and to send email; they process it on our behalf, not for their own purposes. Google is different: the Google Ads tag sends it data directly from your browser, and Google also uses that data under its own privacy policy. A free file CDN also receives the usual request data when your browser fetches the homepage's 3D lighting file."
        surface="paper"
        head={["Provider", "Role", "What it receives"]}
        rows={PROCESSORS.map((p) => [p.name, p.role, p.data])}
      />

      <ProseWithRail id="retention" surface="canvas">
        <SectionHead eyebrow="Retention and security" title="How long we keep it, and how it is held" />
        <div style={{ marginTop: "1.5rem" }}>
          <p>
            Enquiries are kept while the conversation is live and for as long as we may need a record
            of it. We have not set a fixed deletion schedule; if you ask us to delete your enquiry we
            will do so, and we will confirm when it is done. Proposal portal records, including the
            IP addresses kept to rate-limit access-code requests, have no fixed deletion schedule
            either.
          </p>
          <p>
            Submissions travel over HTTPS and are stored in a hosted database configured so the
            public website key can only write new rows, never read existing ones. No system is
            perfectly secure, and we do not claim any certification, attestation, or accreditation
            for this site or for any {LEGAL_ENTITY} product.
          </p>
        </div>
      </ProseWithRail>

      <ProseWithRail id="rights" surface="paper">
        <SectionHead eyebrow="Your choices" title="Access, correction, and deletion" />
        <div style={{ marginTop: "1.5rem" }}>
          <p>
            Email{" "}
            <a href={`mailto:${LEGAL_CONTACT}`} style={link}>
              {LEGAL_CONTACT}
            </a>{" "}
            and ask us to send you a copy of what we hold about you, correct something that is wrong,
            or delete it entirely. Please write from the address you used on the form so we can match
            the record without asking you for more personal information than we already have.
            Deleting your enquiry here does not remove what the Google Ads tag already sent to
            Google, including the signal that you sent the form; Google keeps that under its own
            policy.
          </p>
          <p>
            Depending on where you live, local law may give you additional rights — for example under
            the GDPR in the UK and EU, or the CCPA in California. We will honour a request of the
            kinds described above regardless of where you are, without asking which law you are
            relying on.
          </p>
          <p>
            Advertising: the Google Ads tag never loads in a browser that sends Global Privacy
            Control, so nothing about your visit goes to Google. Visitors in the EEA, the UK and
            Switzerland get no ad cookies at all. You can also manage how Google personalises ads
            for you at myadcenter.google.com. Under California law, letting Google collect visit
            data for advertising may count as selling or sharing personal information; turning on
            Global Privacy Control opts you out of that here, and the site honours it automatically.
          </p>
        </div>
      </ProseWithRail>

      <LimitsBlock
        eyebrow="Stated plainly"
        title="What this site does not do"
        lede="Written as flat statements so they can be checked against the page source rather than taken on trust."
        items={NOT_TRUE_OF_THIS_SITE}
      />

      <Section surface="paper" width="content" pad="flow" id="contact">
        <SectionHead
          eyebrow="Contact"
          title="Questions about this policy"
          lede={`Write to ${LEGAL_CONTACT}. If we change this policy we will update the date on this page; material changes will say what changed. Changed 2026-12-12: when you send the enquiry form, the Google Ads tag now tells Google that an enquiry was sent (never your answers). Google uses that to report which ads bring enquiries, to decide who sees our ads, and to add the browser to a remarketing list of people who enquired. We also corrected the list of form fields (there is no message field) and the description of the form's spam checks, including the limit on repeated submissions from one IP address. Changed 2026-12-10: we added the Google Ads tag (until then this site ran no ad or analytics tags and set no cookies for visitors), and this page now also describes the invite-only proposal portal and the 3D lighting file's CDN.`}
        />
        <p className="eyebrow" style={{ marginTop: "2rem" }}>
          Last updated {POLICY_UPDATED} · {LEGAL_ENTITY}
        </p>
      </Section>

      <RelatedRail
        title="Related"
        surface="canvas"
        items={[
          { href: "/terms", label: "LEGAL", title: "Terms of use" },
          { href: "/cookies", label: "LEGAL", title: "Cookies and browser storage" },
          { href: "/invest", label: "INVEST", title: "Investor information" },
        ]}
      />
    </main>
  );
}
