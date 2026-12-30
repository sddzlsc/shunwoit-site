import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { LaunchCard } from "@/components/launch-card";
import { WhatsAppLink } from "@/components/whatsapp";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { homeFaqs, mailto, services } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "WeChat Mini Program Development for Global Brands | Shunwo",
  description:
    "WeChat Mini Program development for teams outside China: retail, membership, booking and WeChat Pay. AI agents and China-market software too. From US$3,900.",
  path: "/",
  absolute: true,
});

const ticker = [
  "WeChat Mini Programs",
  "WeChat Pay",
  "Mini Program AI assistants",
  "China-ready H5 & web",
  "WeChat login integration",
  "Filing coordination",
  "Launch support",
];

const problems = [
  {
    number: "01",
    title: "A translated website is not a WeChat product.",
    text: "Your customers live in WeChat: they scan, share, log in, pay and come back there. A translated desktop page does not meet them where they are.",
  },
  {
    number: "02",
    title: "The account is the first milestone.",
    text: "Entity, category, verification, filing and merchant onboarding shape what can be built. We check the path before promising a feature.",
  },
  {
    number: "03",
    title: "Launch is not the finish line.",
    text: "Someone must own the content, reviews, errors and improvements after release. We hand over the product with the runbook and training to run it.",
  },
];

const steps = [
  {
    n: "01",
    title: "Scope",
    text: "One primary user journey, the data it needs and the account/payment path. Get a written scope and fixed quote, even if the answer is “start with a web product instead”.",
    foot: "Week 0",
  },
  {
    n: "02",
    title: "Prototype",
    text: "Map the flow in native WeChat patterns: login, sharing, scanning, notifications and payment. Test the shape before building all of it.",
    foot: "Weeks 1–2",
  },
  {
    n: "03",
    title: "Build",
    text: "Front end, backend, admin and integrations. Weekly demo against a staging account. Account, filing and review tasks run in parallel.",
    foot: "Weeks 2–6",
  },
  {
    n: "04",
    title: "Launch",
    text: "Submission support, release checklist, monitoring and training. We stay close through the first two weeks after launch.",
    foot: "Weeks 6–8+",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(homeFaqs)} />

      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">WeChat Mini Programs · WeChat AI · China-market software</p>
            <h1 className="hero-title">
              WeChat Mini Programs,
              <br />
              built for teams <em>outside China.</em>
            </h1>
            <p className="hero-sub">
              Shunwo designs and ships native WeChat experiences for retail, membership,
              booking and field operations — and the web, payment and backend systems
              behind them. For brands in the US, Canada, UK/EU and Australia.
            </p>
            <div className="hero-actions">
              <WhatsAppLink className="btn btn-whatsapp btn-large" placement="hero">
                Chat on WhatsApp <ArrowRight />
              </WhatsAppLink>
              <a className="btn btn-outline btn-large" href={mailto("WeChat Mini Program or China launch")}>
                Email about a China launch
              </a>
              <Link className="text-link" href="/services/wechat-mini-program-development/">
                See the WeChat service
              </Link>
            </div>
            <ul className="hero-meta" aria-label="At a glance">
              <li>US · Canada · UK/EU · Australia</li>
              <li>Focused builds from US$3,900</li>
              <li>WeChat · Pay · Filing coordination</li>
            </ul>
          </div>
          <LaunchCard />
        </div>

        <div className="cap-strip" aria-label="Capabilities">
          <div className="cap-track" aria-hidden="true">
            <span>{ticker.join(" / ")}</span>
            <span>{ticker.join(" / ")}</span>
          </div>
        </div>
      </section>

      <section className="section section--deep">
        <div className="wrap">
          <p className="eyebrow">The China gap</p>
          <h2 className="section-title" style={{ maxWidth: "1000px" }}>
            Your customers are in WeChat.
            <br />
            Your product is not.
          </h2>
          <div className="problem-grid" style={{ marginTop: "clamp(34px, 5vw, 58px)" }}>
            {problems.map((problem) => (
              <article className="problem-item" key={problem.number}>
                <span className="problem-num">{problem.number} / 03</span>
                <h3 className="problem-title">{problem.title}</h3>
                <p className="problem-text">{problem.text}</p>
              </article>
            ))}
          </div>
          <p className="pull-quote">
            The launch is not the hard part. <em>Landing in the right app is.</em>
          </p>
        </div>
      </section>

      <section className="section" id="services">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">What we do</p>
              <h2 className="section-title">Three ways into the China market.</h2>
            </div>
            <p className="section-intro">
              Start with the customer journey, not a technology wish list. We will help
              you choose the smallest product that proves something real.
            </p>
          </div>

          <div className="three-col">
            {services.map((service) => (
              <article className="panel" key={service.slug} style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                <p className="panel-kicker">{service.number} / {service.short}</p>
                <h3 className="panel-title">{service.name}</h3>
                <p>{service.cardBlurb}</p>
                <ul className="check-list" style={{ marginTop: "17px" }}>
                  {service.cardPoints.map((point) => (
                    <li key={point}>
                      <span aria-hidden="true" style={{ color: "var(--green)", fontFamily: "var(--mono)", fontSize: "0.66rem", paddingTop: "4px" }}>→</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p style={{ marginTop: "auto", paddingTop: "22px", fontFamily: "var(--mono)", fontSize: "0.58rem", lineHeight: "1.5", letterSpacing: "0.04em", textTransform: "uppercase", color: "var(--green)" }}>
                  {service.pricing}
                </p>
                <p style={{ marginTop: "14px" }}>
                  <Link className="text-link" href={`/services/${service.slug}/`}>
                    Explore {service.short.toLowerCase()} <ArrowUpRight />
                  </Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">Before code</p>
            <h2 className="content-aside-title">The things that make or break a China launch.</h2>
            <p>
              Product design is the easy part. Account ownership, category rules and
              payment eligibility need checking early.
            </p>
          </aside>
          <div className="content-body">
            <ul className="check-list">
              <li><strong>Entity and account.</strong> The Mini Program account should be registered, verified and owned by you or your China entity. We are your technical delivery partner, not the account owner.</li>
              <li><strong>Category and qualification.</strong> Some categories require extra licences or content qualifications. We identify likely requirements during discovery; confirm eligibility with your advisers.</li>
              <li><strong>Filing.</strong> Mainland China Mini Programs and relevant domains typically require ICP filing (备案). We help coordinate the technical material and sequence the work.</li>
              <li><strong>Payments.</strong> WeChat Pay requires a merchant account, settlement details and review. Payment flows, callbacks and refunds are part of the build.</li>
              <li><strong>Data and hosting.</strong> Data residency, cross-border transfers and vendor access need to fit your policy and applicable rules. We make the data-flow diagram explicit before we start.</li>
            </ul>
            <div className="callout">
              <span className="callout-label">Not legal advice</span>
              <p>
                We are engineers. We can explain how technical requirements affect the
                product. Entity, tax, licensing and data-compliance questions should go to
                a qualified adviser in China.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">How we work</p>
              <h2 className="section-title">A small, legible path to launch.</h2>
            </div>
            <p className="section-intro">
              Account and filing tasks start early in parallel with design. The first
              usable build appears before the paperwork is finished.
            </p>
          </div>
          <div className="steps">
            {steps.map((step) => (
              <article className="step" key={step.n}>
                <div className="step-top"><span>{step.n}</span></div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-text">{step.text}</p>
                <p className="step-foot">{step.foot}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="sprint-band">
            <div className="sprint-band-grid">
              <div>
                <p className="eyebrow eyebrow--light">Fixed-scope pricing</p>
                <h2 className="sprint-band-title">
                  A focused WeChat Mini Program from <em>US$3,900.</em>
                </h2>
                <p className="sprint-band-copy">
                  One clear customer journey, designed for WeChat and built properly.
                  WeChat login, payment integration and the backend needed to run it —
                  with a handover your team can own.
                </p>
                <ul className="sprint-list">
                  <li>Scope and UX for one journey</li>
                  <li>Native or Taro build</li>
                  <li>WeChat login and payment integration</li>
                  <li>Launch support and training</li>
                </ul>
                <div className="actions">
                  <Link className="btn btn-lime" href="/pricing/">
                    See pricing <ArrowRight />
                  </Link>
                  <WhatsAppLink className="btn btn-ghost-light" placement="home-pricing" text="Hi Shunwo, I would like a quote for a WeChat Mini Program.">
                    Ask about scope on WhatsApp
                  </WhatsAppLink>
                </div>
              </div>
              <div className="sprint-price">
                <p className="sprint-price-label">Focused WeChat build</p>
                <p className="sprint-price-amount">
                  <span>from US$</span>3,900
                </p>
                <p className="sprint-price-note">
                  Typical focused builds take 4–8 weeks after scope, plus account, filing
                  and review time. Final price depends on scope and integrations.
                </p>
                <Link className="text-link" href="/services/wechat-mini-program-development/" style={{ color: "var(--lime)", borderBottom: "0" }}>
                  WeChat details <ArrowUpRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap faq-layout">
          <div className="faq-aside">
            <p className="eyebrow">Before you commit</p>
            <h2 className="section-title">The questions buyers ask first.</h2>
            <p>
              Tell us your market, entity and customer journey. We will tell you whether
              a Mini Program is the right first product or if another step comes first.
            </p>
            <p style={{ marginTop: "18px" }}>
              <Link className="text-link" href="/contact/">
                Ask about a China launch <ArrowUpRight />
              </Link>
            </p>
          </div>
          <FaqList items={homeFaqs} />
        </div>
      </section>

      <CtaBand subject="WeChat Mini Program or China launch" />
    </>
  );
}
