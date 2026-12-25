import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { ArrowUpRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import type { Faq } from "@/lib/site";

export const metadata: Metadata = {
  title: "WeChat Mini Program development company for global brands",
  description:
    "WeChat Mini Program development for brands outside China: retail, membership, bookings and field operations. Native or Taro builds, WeChat login, payments and launch coordination. From US$3,900.",
  alternates: { canonical: "/services/wechat-mini-program-development/" },
};

const faqs: Faq[] = [
  {
    q: "What is a WeChat Mini Program?",
    a: "A WeChat Mini Program is an app-like experience that runs inside WeChat. Users open it from a chat, QR code, search result or official account; there is no app-store install. It can support WeChat login, payments, sharing, location and notifications within the platform’s rules.",
  },
  {
    q: "How much does WeChat Mini Program development cost?",
    a: "A focused build with Shunwo starts at US$3,900. A simple booking or membership product is very different from a storefront with inventory, payments, roles and analytics. After scoping you get a written scope and fixed quote. WeChat certification and third-party fees are separate.",
  },
  {
    q: "How long does it take?",
    a: "Most focused builds take four to eight weeks after scope is agreed. Account registration, verification, ICP filing and WeChat review can add calendar time depending on your documents and category. We start those tasks in parallel with design and building.",
  },
  {
    q: "Do we need a Chinese entity and ICP filing?",
    a: "Eligibility depends on your entity, category and required capabilities. Many brands use a mainland China entity; WeChat supports overseas entities in some cases but features and payment options can differ. Mainland China Mini Programs and relevant domains typically also require ICP filing (备案). We help map the technical path; confirm the legal and tax position with an adviser in China.",
  },
  {
    q: "Native Mini Program or Taro?",
    a: "Native WXML/WXSS/TypeScript is the most direct option for a WeChat-only product and gives the closest access to platform capabilities. Taro or uni-app can share a React or Vue codebase across WeChat and other channels. We recommend the simpler option for the actual product, not a framework because it is fashionable.",
  },
  {
    q: "Can you use our existing Shopify, CRM or APIs?",
    a: "Often, yes, if the APIs are reachable from the Mini Program backend and compliant with your data rules. We commonly build a thin caching backend between WeChat and your existing systems. Cross-border data flows and network reachability are checked in the first week.",
  },
  {
    q: "Do you implement WeChat Pay?",
    a: "Yes: payment requests, callbacks, order status, refunds and reconciliation support. The merchant account and settlement account must be in your (or your China entity’s) name. We coordinate with your finance team through onboarding.",
  },
];

const useCases = [
  ["Retail & DTC", "Storefront, member pricing, coupons, QR campaigns and order support inside WeChat."],
  ["Membership & loyalty", "Points, tiers, referrals and check-in with a staff view for manual adjustments."],
  ["Bookings", "Availability, deposits, reminders and cancellation policies for rooms, tables or services."],
  ["Field operations", "Checklists, photo evidence, approvals and reporting for distributed teams in China."],
];

export default function WeChatMiniProgramPage() {
  const path = "/services/wechat-mini-program-development/";
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "WeChat Mini Program development",
            description:
              "Design and development of WeChat Mini Programs for retail, membership, bookings and field operations in mainland China, including WeChat login, payment integration and launch coordination.",
            path,
            serviceType: "WeChat Mini Program development",
          }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: "WeChat Mini Program development", path },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Service 01 / WeChat Mini Program development"
        title={<>A WeChat presence that feels <em>local — built by a team you can talk to.</em></>}
        lede={
          <p>
            We design and build native-feeling WeChat Mini Programs for retail,
            membership, bookings and operations in mainland China — for brands and
            operators outside China.
          </p>
        }
        crumbs={[{ name: "Services", href: "/services/" }, { name: "WeChat Mini Program development" }]}
        meta={["Focused builds from US$3,900", "4–8 weeks typical", "WeChat login · Pay · Launch"]}
        aside={
          <div className="offer-mini">
            <p className="offer-mini-label">Focused WeChat build</p>
            <p className="offer-mini-price">from $3.9k</p>
            <p>
              <strong>One journey, done properly.</strong>
              Scope, design, build, WeChat login/payment integration and launch support.
              <Link href="/pricing/" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}> See pricing →</Link>
            </p>
          </div>
        }
      />

      <section className="section" style={{ paddingTop: "clamp(44px, 6vw, 76px)" }}>
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">Why WeChat</p>
            <h2 className="content-aside-title">The storefront is already in their pocket.</h2>
            <p>
              In mainland China, WeChat is where people chat, scan, pay, book, share and
              buy. A Mini Program lives inside that context with no app-store detour.
            </p>
          </aside>
          <div className="content-body">
            <p className="lead-answer">
              A WeChat Mini Program is an app-like experience that runs inside WeChat.
              Users open it from a conversation, QR code or search result; there is
              nothing to install, and payment can happen without leaving the session.
            </p>
            <p>
              For an international brand or operator, that can be the difference between
              a campaign that ends at a landing page and one that ends in an account and
              a transaction. It is also a distinct engineering environment: account
              verification, category rules, review, filing and payment are part of the
              product plan — not an afterthought.
            </p>
            <h3>Typical jobs we build</h3>
            <ul>
              <li><strong>Retail and DTC.</strong> Catalogue, cart, WeChat Pay, member pricing, coupons and order support.</li>
              <li><strong>Membership and loyalty.</strong> Points, tiers, check-in, referrals and a staff view for manual adjustments.</li>
              <li><strong>Bookings.</strong> Location, availability, deposits, reminders and cancellation policies.</li>
              <li><strong>Field teams.</strong> Checklists, photo upload, approvals, location capture and an operations dashboard.</li>
            </ul>
            <div className="callout">
              <span className="callout-label">Do not build a Mini Program if…</span>
              <p>
                Your audience is not in China or your product only needs an occasional
                landing page. A fast responsive website is usually cheaper and easier to
                distribute. We will say so if that is the better first step.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Where it fits</p>
              <h2 className="section-title">One product surface, four common shapes.</h2>
            </div>
            <p className="section-intro">
              We keep the first release narrow enough to launch and useful enough to
              learn from. Then we expand based on real usage.
            </p>
          </div>
          <div className="two-col" style={{ gap: "15px" }}>
            {useCases.map(([title, text]) => (
              <div className="panel" key={title} style={{ padding: "27px 29px" }}>
                <h3 className="panel-title">{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">Build choices</p>
            <h2 className="content-aside-title">Native where it matters. Pragmatic everywhere else.</h2>
            <p>
              We choose the least complex architecture that meets the product goal and
              can be maintained by the team you have.
            </p>
          </aside>
          <div className="content-body">
            <div className="two-col" style={{ gap: "15px" }}>
              <div className="panel">
                <p className="panel-kicker">Option A</p>
                <h3 className="panel-title">Native Mini Program</h3>
                <p>WXML, WXSS and TypeScript/JavaScript with the official framework. Best for a WeChat-only product that needs direct access to platform capabilities.</p>
              </div>
              <div className="panel">
                <p className="panel-kicker">Option B</p>
                <h3 className="panel-title">Taro or uni-app</h3>
                <p>A React or Vue codebase that can also target H5 or other channels. Useful when one small team must cover several platforms, at the cost of some abstraction.</p>
              </div>
              <div className="panel">
                <p className="panel-kicker">Backend</p>
                <h3 className="panel-title">Your systems, or a thin layer</h3>
                <p>Integrate existing APIs where safe. Otherwise we build a small Node or Python backend with caching, retries and explicit permissions.</p>
              </div>
              <div className="panel">
                <p className="panel-kicker">Measurement</p>
                <h3 className="panel-title">First-party events</h3>
                <p>We instrument the actions that matter: activation, add-to-cart, booking, payment, repeat use and errors. WeChat analytics alone is not enough.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">Before code</p>
            <h2 className="content-aside-title">Account, filing, payments — in parallel.</h2>
            <p>
              These determine what can launch, and how long it takes. Check them before
              anyone spends weeks designing features.
            </p>
          </aside>
          <div className="content-body">
            <ul className="check-list">
              <li><strong>Entity and account.</strong> The Mini Program account should be registered, verified and owned by you or your China entity.</li>
              <li><strong>Category and qualification.</strong> Some categories require extra licences or content qualifications. Confirm with your advisers; we map the technical impact.</li>
              <li><strong>Filing.</strong> Mainland China Mini Programs and relevant domains typically require ICP filing (备案). We help coordinate the technical material and sequence.</li>
              <li><strong>Payments.</strong> WeChat Pay needs a merchant account and review. Payment flows, callbacks and refunds are part of the build.</li>
              <li><strong>Data and hosting.</strong> Data residency, cross-border transfers and vendor access must fit your policy and applicable rules. We draw the data-flow diagram before we start.</li>
            </ul>
            <div className="callout">
              <span className="callout-label">Not legal advice</span>
              <p>
                We are engineers; we are not a law firm or an accountant. Entity, tax,
                licensing and data-compliance questions should go to a qualified adviser
                in China.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap faq-layout">
          <div className="faq-aside">
            <p className="eyebrow">Questions</p>
            <h2 className="section-title">Before you commit to China tech.</h2>
            <p>
              Tell us your market, entity and customer journey. We will tell you whether
              a Mini Program is the right first product or if a website comes first.
            </p>
            <p style={{ marginTop: "18px" }}>
              <Link className="text-link" href="/contact/">
                Ask about a China launch <ArrowUpRight />
              </Link>
            </p>
          </div>
          <FaqList items={faqs} id="wechat-faq" />
        </div>
      </section>

      <CtaBand
        title="China launch? Start with the account, not the sketch."
        body="Tell us what you want to sell or operate in China and what entity you have today. We will map the product, account, payment and filing path before anyone writes code."
        subject="WeChat Mini Program enquiry"
      />
    </>
  );
}
