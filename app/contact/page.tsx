import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { WhatsAppLink } from "@/components/whatsapp";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { mailto, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact Shunwo on WhatsApp or Email",
  description:
    "Message Shunwo on WhatsApp or email a paragraph about your China launch. We reply within one business day with a first view on scope and the account path.",
  path: "/contact/",
});

const brief = [
  "What you want to sell or operate in China.",
  "Who the customer is and the main journey they need to complete.",
  "What you have today: website, app, e-commerce, API, none.",
  "Your entity status: overseas entity, China entity, or still deciding.",
  "Deadline and any budget range you have in mind.",
];

export default function ContactPage() {
  const emailHref = mailto("WeChat Mini Program or China launch — a paragraph about my project");
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact/" },
        ])}
      />
      <PageHero
        eyebrow="Contact / start with a paragraph"
        title={<>Tell us about your <em>China launch.</em></>}
        lede={
          <p>
            The fastest way to get a useful answer is to message us on WhatsApp or email a paragraph about the
            market, the customer journey and your entity status. We reply within one
            business day with a first view on the product and the account path.
          </p>
        }
        crumbs={[{ name: "Contact" }]}
        meta={["Reply within 1 business day", "US · Canada · UK/EU · Australia", "No deck required"]}
        aside={
          <div className="offer-mini">
            <p className="offer-mini-label">Say hello</p>
            <p style={{ margin: "0 0 12px", fontFamily: "var(--serif)", fontSize: "2rem", lineHeight: 1.05, letterSpacing: "-0.03em", fontWeight: 500 }}>
              A paragraph is plenty.
            </p>
            <p>
              <strong>Email</strong>
              <a href={emailHref} style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>{site.email}</a>
            </p>
            <p>
              <strong>WhatsApp</strong> 
              <WhatsAppLink placement="contact-aside">{site.phoneDisplay}</WhatsAppLink>
            </p>
            <p>
              <strong>Phone</strong>{" "}
              <a href={site.phoneHref} style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>{site.phoneDisplay}</a>
            </p>
          </div>
        }
      />

      <section className="section" style={{ paddingTop: "clamp(42px, 6vw, 70px)" }}>
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">What to send</p>
            <h2 className="content-aside-title">Helpful, not formal.</h2>
            <p>
              You do not need a 20-page brief. These five things are enough for a useful
              reply.
            </p>
          </aside>
          <div className="content-body">
            <ul className="check-list">
              {brief.map((item) => (
                <li key={item}><CheckIcon /><span>{item}</span></li>
              ))}
            </ul>
            <div className="actions" style={{ marginTop: "30px" }}>
              <WhatsAppLink className="btn btn-whatsapp btn-large" placement="contact">
                Chat on WhatsApp <ArrowUpRight />
              </WhatsAppLink>
              <a className="btn btn-ink btn-large" href={emailHref}>
                Email {site.email} <ArrowUpRight />
              </a>
              <Link className="btn btn-outline btn-large" href="/pricing/">
                See starting prices
              </Link>
            </div>
            <div className="callout" style={{ marginTop: "34px" }}>
              <span className="callout-label">Please don’t send secrets</span>
              <p>
                Do not email passwords, payment details or confidential customer data in
                your first note. We will sign an NDA before getting access to anything
                sensitive.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">What happens next</p>
              <h2 className="section-title">Four short steps, no pressure.</h2>
            </div>
            <p className="section-intro">
              The first call is a fit check. If we are not the right people for the job,
              we will try to point you somewhere better.
            </p>
          </div>
          <div className="steps">
            <article className="step">
              <div className="step-top"><span>01</span></div>
              <h3 className="step-title">We reply.</h3>
              <p className="step-text">Within one business day, a real person reads your note. We may ask two questions or suggest a 20-minute call.</p>
              <p className="step-foot">Usually same day</p>
            </article>
            <article className="step">
              <div className="step-top"><span>02</span></div>
              <h3 className="step-title">Fit call.</h3>
              <p className="step-text">Twenty minutes to understand the market, the customer journey and whether a Mini Program or another path fits.</p>
              <p className="step-foot">20 minutes · free</p>
            </article>
            <article className="step">
              <div className="step-top"><span>03</span></div>
              <h3 className="step-title">Written scope.</h3>
              <p className="step-text">If it makes sense, you get a short scope, fixed price, timeline and the account/filing checklist — usually within two business days.</p>
              <p className="step-foot">Fixed quote</p>
            </article>
            <article className="step">
              <div className="step-top"><span>04</span></div>
              <h3 className="step-title">Start small.</h3>
              <p className="step-text">Approve the scope and we book the start date. You see a working prototype in the first two weeks.</p>
              <p className="step-foot">Your call</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
