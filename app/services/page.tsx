import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { ArrowUpRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { breadcrumbSchema } from "@/lib/schema";
import { services } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "WeChat Mini Program, AI Agent and China Software Services",
  description:
    "Compare Shunwo services: WeChat Mini Programs from US$3,900, WeChat AI agents from US$4,900 and China-ready web and app backends from US$4,900.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services/" },
        ])}
      />
      <PageHero
        eyebrow="Capabilities"
        title={<>WeChat, China-ready software <em>and AI — in one place.</em></>}
        lede={
          <p>
            Start with the customer journey. We will help you choose the smallest
            China-facing product that proves something real, then build it properly.
          </p>
        }
        crumbs={[{ name: "Services" }]}
        meta={["Focused builds from US$3,900", "English-speaking engineers", "One accountable team"]}
      />

      <section className="section" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="service-index">
            {services.map((service) => (
              <Link className="service-index-row" href={`/services/${service.slug}/`} key={service.slug}>
                <span className="service-index-num">{service.number}</span>
                <h2 className="service-index-title">{service.name}</h2>
                <div>
                  <p className="service-index-blurb">{service.cardBlurb}</p>
                  <p className="service-index-price">{service.pricing}</p>
                </div>
                <span className="service-index-arrow"><ArrowUpRight /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">Sister practices</p>
            <h2 className="content-aside-title">Need something beyond China?</h2>
            <p>
              We keep each practice focused. The same core team also runs two sister
              studios for broader needs.
            </p>
          </aside>
          <div className="content-body">
            <div className="two-col" style={{ gap: "15px" }}>
              <div className="panel">
                <p className="panel-kicker">Websites &amp; apps</p>
                <h3 className="panel-title"><a href="https://wiwana.com/">Wiwana</a></h3>
                <p>
                  AI-native marketing sites, web apps, customer portals and cross-platform
                  mobile apps for teams in the US, Canada, UK/EU and Australia.
                </p>
              </div>
              <div className="panel">
                <p className="panel-kicker">AI agents &amp; FDE</p>
                <h3 className="panel-title"><a href="https://greenfde.com/">GreenFDE</a></h3>
                <p>
                  Forward-deployed engineers for AI agents, workflow automation,
                  evaluations and production deployment beyond a WeChat-first workflow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand subject="Services enquiry — Shunwo" />
    </>
  );
}
