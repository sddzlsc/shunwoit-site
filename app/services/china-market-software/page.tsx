import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { ArrowUpRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import type { Faq } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "China-Market Software and WeChat Integration",
  description:
    "China-market software for global teams: Chinese-language H5, websites, app backends, WeChat login and payments. From US$4,900, with a written fixed quote.",
  path: "/services/china-market-software/",
});

const faqs: Faq[] = [
  {
    q: "What is China-market software?",
    a: "It is the product surface your China customers touch: a Chinese-language H5 or website, a Mini Program, a WeChat login flow, an app backend hosted for China, or an integration between your global product and Chinese payment or messaging tools. You usually do not need to rebuild your whole platform; you need a focused layer that fits your existing systems.",
  },
  {
    q: "Can you add WeChat login to our existing app?",
    a: "We can design the integration with WeChat Open Platform for approved app types and your account. It requires an approved WeChat Open Platform account, proper app registration and a callback domain. We implement the technical flow; platform approval and availability depend on WeChat and your entity.",
  },
  {
    q: "Do we need to host in mainland China?",
    a: "Not always. It depends on your users, latency needs, data requirements and the platform capabilities you rely on. If mainland hosting is required, relevant domains may need ICP filing. We map the options and dependencies before choosing an architecture.",
  },
  {
    q: "How much does it cost?",
    a: "A focused China-market web, H5 or integration build starts at US$4,900. The final figure depends on the number of screens, integrations, data rules and whether a WeChat Mini Program is also part of the product. You get a written scope and fixed quote after a short call.",
  },
  {
    q: "Can you translate our website into Chinese?",
    a: "We can structure a real Chinese-language version — separate URLs, appropriate tone and locally relevant proof — and build it. We are engineers and product people, not a certified translation agency; for regulated or brand-sensitive copy we recommend a professional Chinese copywriter alongside us.",
  },
  {
    q: "Is our data safe?",
    a: "We map what data crosses which border, minimise access and choose hosting with your policy in mind. We are not lawyers; cross-border data compliance should be confirmed with qualified advisers. We make the technical data flow explicit and avoid unnecessary copies.",
  },
];

export default function ChinaMarketSoftwarePage() {
  const path = "/services/china-market-software/";
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "China-market software development",
            description:
              "China-ready websites, H5, app backends and WeChat integrations: WeChat login, WeChat Pay, local hosting and data mapping for global teams.",
            path,
            serviceType: "China-market software development",
          }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: "China-market software", path },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Service 03 / China-market software"
        title={<>China-ready web and app backends — <em>without rebuilding everything.</em></>}
        lede={
          <p>
            We build the focused layer your China customers touch: Chinese-language
            sites and H5, WeChat login and payments, and app backends that connect
            safely to your existing product.
          </p>
        }
        crumbs={[{ name: "Services", href: "/services/" }, { name: "China-market software" }]}
        meta={["From US$4,900", "WeChat login · Pay · H5", "Built for teams outside China"]}
        aside={
          <div className="offer-mini">
            <p className="offer-mini-label">China-ready layer</p>
            <p className="offer-mini-price">from $4.9k</p>
            <p>
              <strong>Use your existing product.</strong>
              We connect a focused China surface to the systems you already run.{" "}
              <Link href="/contact/" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>Tell us what you have →</Link>
            </p>
          </div>
        }
      />

      <section className="section" style={{ paddingTop: "clamp(44px, 6vw, 76px)" }}>
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">The pattern</p>
            <h2 className="content-aside-title">Your product is global. Your China entry point should feel local.</h2>
            <p>
              Most global teams do not need a second company or a full rewrite. They
              need a clear, well-engineered front door to the product they already have.
            </p>
          </aside>
          <div className="content-body">
            <p className="lead-answer">
              China-market software is the layer that makes your product usable for
              China customers: the right language, WeChat identity, local payment
              methods, latency and a data path that fits your rules.
            </p>
            <p>
              It might be a Chinese-language H5 with WeChat login, a WeChat Pay checkout
              connected to your existing catalogue, or an app backend in a suitable
              region. We scope the smallest layer that delivers the customer journey
              without forking your whole product.
            </p>
            <h3>What we build</h3>
            <ul>
              <li><strong>Chinese-language websites and H5.</strong> Real localized pages, not a parameter-driven translation widget. Separate URLs, correct metadata and local proof.</li>
              <li><strong>WeChat login for approved products.</strong> Open Platform app or website login where your account type allows it, with safe session handling.</li>
              <li><strong>WeChat Pay and order flows.</strong> Payment requests, callbacks, order state, refunds and reconciliation support, integrated with your existing systems.</li>
              <li><strong>App and API backends.</strong> A thin backend that sits between your global platform and Chinese channels, with caching, retries and permission boundaries.</li>
              <li><strong>Local hosting and data mapping.</strong> Where required, choose an appropriate cloud/region and document exactly what data moves where.</li>
            </ul>
            <div className="callout">
              <span className="callout-label">Existing Shopify / CRM / app?</span>
              <p>
                Good. We start with what you have. The first week is about reachability,
                data flow and which capabilities your accounts actually have. We do not
                promise integrations that the platform or your subscription does not allow.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">How we choose</p>
            <h2 className="content-aside-title">Start with the one journey.</h2>
            <p>
              A third of the effort is usually deciding what not to build. We use a small
              set of default patterns, chosen for maintainability.
            </p>
          </aside>
          <div className="content-body">
            <div className="two-col" style={{ gap: "15px" }}>
              <div className="panel">
                <p className="panel-kicker">Front end</p>
                <h3 className="panel-title">Next.js, H5, Taro</h3>
                <p>Server-rendered or static sites where discoverability matters. H5 pages built for Chinese mobile networks. Taro when sharing code with a Mini Program.</p>
              </div>
              <div className="panel">
                <p className="panel-kicker">Backend</p>
                <h3 className="panel-title">Node · Python · Postgres</h3>
                <p>Thin services with explicit permissions, retries and logging. Prefer your existing source of truth over creating a second one.</p>
              </div>
              <div className="panel">
                <p className="panel-kicker">WeChat</p>
                <h3 className="panel-title">Login · Pay · Open Platform</h3>
                <p>Implemented where your account type permits. We are explicit about what needs platform approval and what we cannot control.</p>
              </div>
              <div className="panel">
                <p className="panel-kicker">Operations</p>
                <h3 className="panel-title">Vercel · Cloudflare · Tencent Cloud</h3>
                <p>Chosen by user location, latency, data rules and your team’s ability to operate them. We document the why, not just the what.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap faq-layout">
          <div className="faq-aside">
            <p className="eyebrow">Questions</p>
            <h2 className="section-title">Practical ones, before the first call.</h2>
            <p>
              Send us your current stack and the China journey you want to support. We
              will tell you what can be reused and what needs a separate layer.
            </p>
            <p style={{ marginTop: "18px" }}>
              <Link className="text-link" href="/contact/">
                Ask about China integration <ArrowUpRight />
              </Link>
            </p>
          </div>
          <FaqList items={faqs} id="china-software-faq" />
        </div>
      </section>

      <CtaBand
        title="China entry doesn’t need a second platform."
        body="Tell us what you already run and what your China customer needs to do. We will map the smallest layer that connects them."
        subject="China-market software enquiry"
      />
    </>
  );
}
