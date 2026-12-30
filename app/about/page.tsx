import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About the WeChat Mini Program Team",
  description:
    "Meet Shunwo, a senior engineering team that builds WeChat Mini Programs, WeChat AI agents and China-market software for brands in the US, Canada, UK/EU and Australia.",
  path: "/about/",
});

const beliefs = [
  ["01", "The platform is part of the design.", "Account, category, review, filing and payment rules shape the product. We plan them with you, not after the build."],
  ["02", "One journey first.", "A focused Mini Program that real customers can complete beats a broad app nobody can finish."],
  ["03", "Handover is part of the build.", "You own the account, code and documentation. You should not need us forever to change a button."],
  ["04", "Tell the truth, early.", "If a website, a simpler flow or a more qualified adviser is the right next step, say it before anyone spends weeks."],
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about/" },
        ])}
      />
      <PageHero
        eyebrow="About / a small team for the China layer"
        title={<>We help global products <em>work in WeChat.</em></>}
        lede={
          <p>
            Shunwo is a senior engineering team for WeChat Mini Programs, WeChat AI
            agents and China-ready web and app backends. We work in English with teams
            in the US, Canada, UK/EU and Australia.
          </p>
        }
        crumbs={[{ name: "About" }]}
        meta={["US · Canada · UK/EU · Australia", "English-speaking engineers", "One accountable team"]}
      />

      <section className="section" style={{ paddingTop: "clamp(44px, 6vw, 76px)" }}>
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">Why Shunwo</p>
            <h2 className="content-aside-title">The China layer is usually the missing piece.</h2>
            <p>
              A global product can be excellent and still fail in China because the
              entry point, login, payment and service flow do not fit how customers
              actually behave.
            </p>
          </aside>
          <div className="content-body">
            <p className="lead-answer">
              We build the focused China-facing layer — a WeChat Mini Program, an AI
              assistant, an H5 or an app backend — and connect it to the product you
              already run.
            </p>
            <p>
              Our team works from China (UTC+8) with English-speaking clients in the US,
              Canada, the UK, Europe and Australia. We keep overlapping hours for calls
              and demos, write decisions in plain English and make the platform rules
              explicit before we quote a feature.
            </p>
            <p>
              We are part of the same small team as <a href="https://wiwana.com/">Wiwana</a>{" "}
              (websites, web apps and mobile apps) and{" "}
              <a href="https://greenfde.com/">GreenFDE</a> (AI agents and
              forward-deployed engineering). That means when the right answer is not a
              WeChat build, we can point you to the right practice without leaving the
              team.
            </p>
            <p>
              We are not the right choice if you need a 100-person outsourcing vendor, a
              workaround for WeChat’s rules, or someone to promise an approval we do not
              control. We are the right choice if you want a focused product built
              properly and explained clearly.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">What we believe</p>
              <h2 className="section-title">Four rules we keep coming back to.</h2>
            </div>
            <p className="section-intro">
              They shape what we scope, how we build and when we tell you to stop.
            </p>
          </div>
          <div className="two-col" style={{ gap: "15px" }}>
            {beliefs.map(([n, title, text]) => (
              <div className="panel" key={n} style={{ padding: "28px 30px" }}>
                <p className="panel-kicker">{n} / Belief</p>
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
            <p className="eyebrow">Get in touch</p>
            <h2 className="content-aside-title">Start with the customer journey.</h2>
            <p>
              We read every email ourselves. A paragraph is enough to begin; no formal
              brief or deck required.
            </p>
          </aside>
          <div className="content-body">
            <p>
              Email <a href={`mailto:${site.email}`}>{site.email}</a> or use the{" "}
              <Link href="/contact/">contact page</Link>. We reply within one business
              day. If you are not sure whether you need a Mini Program, a website or a
              smaller test, say so; that is a useful place to start.
            </p>
            <p>
              For websites and apps beyond China, visit <a href="https://wiwana.com/">wiwana.com</a>.
              For AI agents and forward-deployed engineering, visit{" "}
              <a href="https://greenfde.com/">greenfde.com</a>.
            </p>
          </div>
        </div>
      </section>

      <CtaBand subject="About Shunwo — hello" />
    </>
  );
}
