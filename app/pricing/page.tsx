import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { ArrowUpRight, CheckIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import type { Faq } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "WeChat Mini Program Pricing from US$3,900",
  description:
    "WeChat Mini Program pricing from US$3,900, WeChat AI agents from US$4,900 and China-market software from US$4,900. Fixed scope and a written quote after a short call.",
  path: "/pricing/",
});

const faqs: Faq[] = [
  {
    q: "What is included in a starting price?",
    a: "A focused WeChat Mini Program from US$3,900 includes design and build of one core journey, necessary backend work, WeChat login/payment integration where required, launch support and handover. The exact deliverables are in your proposal. Certification, third-party fees and merchant-account costs are separate.",
  },
  {
    q: "How do you quote?",
    a: "A short call, then a written scope and fixed price. The quote lists what is included, what is not, what we need from you and the sequence of account, filing, build and review tasks. We will say if a website or smaller flow is the smarter first step.",
  },
  {
    q: "What is not included?",
    a: "WeChat certification fees, merchant-account charges, third-party software, paid content, translation by a certified translator, and legal, tax or data-compliance advice are not included. Hosting and model/API costs are listed separately where relevant.",
  },
  {
    q: "How does payment work?",
    a: "Projects are typically split into a reservation payment to start and a balance on launch or handover. The split is in your proposal. We invoice in USD; accepted payment methods are confirmed before you pay.",
  },
  {
    q: "What happens after launch?",
    a: "The handover includes the code, environment notes, a short runbook and training. Fixed-scope builds include 14 days of post-launch support. Our Care & evolution plan starts at US$300/month for monitoring, small changes and improvements.",
  },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={[
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Pricing", path: "/pricing/" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Pricing / fixed scope, in writing"
        title={<>Know what the <em>China build</em> costs.</>}
        lede={
          <p>
            You should not need a sales meeting to know the order of magnitude. These
            are our honest starting points. Your written proposal has the exact scope
            and number.
          </p>
        }
        crumbs={[{ name: "Pricing" }]}
        meta={["Prices in USD", "Fixed scope", "You own the account and code"]}
      />

      <section className="section" style={{ paddingTop: "clamp(42px, 6vw, 70px)" }}>
        <div className="wrap">
          <div className="price-grid">
            <div className="price-card price-card--featured">
              <div className="price-card-top"><span>Most requested</span><span>4–8 weeks</span></div>
              <h2 className="price-card-title">WeChat Mini Program</h2>
              <p className="price-card-tagline">One focused customer journey inside WeChat, built to launch.</p>
              <p className="price-amount"><span>from US$</span>3,900</p>
              <p className="price-unit">Fixed scope · 14-day launch support</p>
              <ul className="price-list">
                <li>Design and build of one core journey</li>
                <li>WeChat login and payment integration</li>
                <li>Backend/API work as scoped</li>
                <li>Launch and handover</li>
              </ul>
              <Link className="btn btn-outline" href="/services/wechat-mini-program-development/">WeChat details</Link>
            </div>
            <div className="price-card">
              <div className="price-card-top"><span>AI</span><span>3–6 weeks</span></div>
              <h2 className="price-card-title">WeChat AI agent</h2>
              <p className="price-card-tagline">A focused assistant for service, booking or lead capture inside WeChat.</p>
              <p className="price-amount"><span>from US$</span>4,900</p>
              <p className="price-unit">Evaluation · guardrails · handover</p>
              <ul className="price-list">
                <li>One clear workflow and knowledge source</li>
                <li>Tools, human handoff and logs</li>
                <li>Evaluation set and guardrails</li>
                <li>Deployment and 14-day support</li>
              </ul>
              <Link className="btn btn-outline" href="/services/wechat-ai-agents/">AI agent details</Link>
            </div>
            <div className="price-card">
              <div className="price-card-top"><span>Integration</span><span>3–6 weeks</span></div>
              <h2 className="price-card-title">China-market software</h2>
              <p className="price-card-tagline">A China-ready H5, web site or app backend connected to what you have.</p>
              <p className="price-amount"><span>from US$</span>4,900</p>
              <p className="price-unit">Existing systems · focused layer</p>
              <ul className="price-list">
                <li>Chinese-language H5 or web</li>
                <li>WeChat login or payment integration</li>
                <li>Thin backend and data mapping</li>
                <li>Launch and handover</li>
              </ul>
              <Link className="btn btn-outline" href="/services/china-market-software/">China software details</Link>
            </div>
          </div>

          <div className="table-wrap" style={{ marginTop: "42px" }}>
            <table>
              <thead>
                <tr><th>Other scope</th><th>From</th><th>Typical shape</th><th>Notes</th></tr>
              </thead>
              <tbody>
                <tr><td>Chinese H5 landing page</td><td>US$1,200</td><td>1–2 weeks</td><td>One campaign, one action, WeChat-friendly</td></tr>
                <tr><td>Care &amp; evolution</td><td>US$300/month</td><td>Monthly</td><td>Monitoring, small fixes, updates and improvements</td></tr>
                <tr><td>Discovery / scoping</td><td>US$490</td><td>5 business days</td><td>Credited toward the build if you proceed</td></tr>
              </tbody>
            </table>
          </div>
          <p className="table-note">
            Starting prices only. Your proposal states exact scope, inclusions, exclusions
            and price. Timelines depend on feedback and account, filing and review time.
          </p>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap two-col">
          <div>
            <p className="eyebrow">Included every time</p>
            <h2 className="section-title">A clear scope. A real handover.</h2>
            <p className="section-intro" style={{ marginTop: "22px", maxWidth: "440px" }}>
              The China layer is complicated enough. We reduce uncertainty where we can:
              fixed price, visible scope, weekly working software.
            </p>
          </div>
          <ul className="check-list" style={{ marginTop: "12px" }}>
            <li><CheckIcon /><span>Written scope, deliverables, dependencies and exclusions</span></li>
            <li><CheckIcon /><span>Weekly working demos — not status reports about work in progress</span></li>
            <li><CheckIcon /><span>Code, environment notes, runbook and training at handover</span></li>
            <li><CheckIcon /><span>14 days of post-launch support on fixed-scope builds</span></li>
            <li><CheckIcon /><span>An honest recommendation when a smaller build is the right answer</span></li>
          </ul>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap faq-layout">
          <div className="faq-aside">
            <p className="eyebrow">Questions</p>
            <h2 className="section-title">Pricing, without the dance.</h2>
            <p>
              Need a budget range for an internal paper? Use the starting prices here
              and note “to be confirmed after scoping”.
            </p>
            <p style={{ marginTop: "18px" }}>
              <Link className="text-link" href="/contact/">
                Ask for a fixed quote <ArrowUpRight />
              </Link>
            </p>
          </div>
          <FaqList items={faqs} id="shunwo-pricing-faq" />
        </div>
      </section>

      <CtaBand
        title="Get a real number for your China launch."
        body="Tell us what you want to operate in China and what entity you have today. We will reply with a first view on scope, the account path and a sensible next step."
        subject="WeChat or China-market quote"
      />
    </>
  );
}
