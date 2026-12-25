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
  title: "WeChat AI agents & chatbot development",
  description:
    "WeChat AI agents for customer service, lead qualification and booking inside your Mini Program or WeChat service flow. Knowledge-grounded replies, human handoff, evaluation and guardrails. From US$4,900.",
  alternates: { canonical: "/services/wechat-ai-agents/" },
};

const faqs: Faq[] = [
  {
    q: "What can a WeChat AI agent do?",
    a: "It can answer questions from your approved knowledge, help a user choose a product or service, qualify a lead, guide a booking, check an order status and hand the conversation to a person when the request is risky or outside its scope. The useful scope is narrow and measurable.",
  },
  {
    q: "Where does the assistant live?",
    a: "Usually inside your WeChat Mini Program, and/or in a WeChat Official Account service flow where your account type and platform rules allow it. We design around the capabilities WeChat actually permits for your account rather than assuming a generic chatbot can do anything.",
  },
  {
    q: "Will it invent answers?",
    a: "We reduce that risk by narrowing the task, grounding replies in approved sources, using structured outputs where possible and defining an explicit ‘I don’t know’ path. High-risk actions require a human approval step. No honest team can promise zero errors; we design for detection, containment and recovery.",
  },
  {
    q: "Can it connect to our CRM, booking or order system?",
    a: "Yes. We connect the agent to a small set of tools: create a lead, check availability, create a booking or look up an order. Each tool has least-privilege access and a clear audit trail. We avoid exposing anything irreversible without confirmation.",
  },
  {
    q: "How much does it cost and how long does it take?",
    a: "A focused WeChat AI agent build starts at US$4,900. A simple FAQ and lead-capture assistant is at the low end; booking, order lookups and multiple integrations increase the scope. Most first versions take three to six weeks after scope is agreed, depending on account readiness and data access.",
  },
  {
    q: "Is it compliant with WeChat rules?",
    a: "We design within the platform’s current rules and your account capabilities: no mass unsolicited messaging, no deceptive impersonation, clear escalation and user controls. Platform policies can change; we confirm the current constraints during discovery rather than promising a workaround.",
  },
];

export default function WechatAiAgentsPage() {
  const path = "/services/wechat-ai-agents/";
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "WeChat AI agent development",
            description:
              "AI assistants for WeChat Mini Programs and WeChat service flows: knowledge-grounded answers, lead qualification, booking, CRM tools, human handoff and evaluation.",
            path,
            serviceType: "WeChat AI agent development",
          }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: "WeChat AI agents", path },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Service 02 / WeChat AI agents"
        title={<>A helpful assistant, <em>right where the conversation is.</em></>}
        lede={
          <p>
            We build AI assistants inside WeChat Mini Programs and service flows that
            answer from approved knowledge, help people choose or book and hand off to
            a human when it matters.
          </p>
        }
        crumbs={[{ name: "Services", href: "/services/" }, { name: "WeChat AI agents" }]}
        meta={["Focused builds from US$4,900", "3–6 weeks typical", "Human handoff built in"]}
        aside={
          <div className="offer-mini">
            <p className="offer-mini-label">First WeChat AI assistant</p>
            <p className="offer-mini-price">from $4.9k</p>
            <p>
              <strong>One workflow. Real users.</strong>
              Start with a narrow job — FAQs, booking, lead capture — and see whether it
              helps. <Link href="/pricing/" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>See pricing →</Link>
            </p>
          </div>
        }
      />

      <section className="section" style={{ paddingTop: "clamp(44px, 6vw, 76px)" }}>
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">The job</p>
            <h2 className="content-aside-title">A narrow assistant beats a generic chatbot.</h2>
            <p>
              The useful question is not “can it answer anything?” It is “which repeated
              conversation can we make faster and more accurate this month?”
            </p>
          </aside>
          <div className="content-body">
            <p className="lead-answer">
              A good WeChat AI agent has a narrow job, approved knowledge, the right
              tools, a test it must pass, and a clear path to a person when the request
              is risky or simply outside its scope.
            </p>
            <p>
              We build the assistant as a small production system: retrieval from your
              documents or product catalogue, defined tool calls, guardrails and logs.
              The model is one component; the work around it is what makes it dependable
              enough for real customers.
            </p>
            <h3>What it can handle</h3>
            <ul>
              <li><strong>Customer service.</strong> Answer from approved FAQs, policies and product information, with source references and a human handoff.</li>
              <li><strong>Lead qualification.</strong> Ask a few useful questions, capture the details and route the lead with context instead of a blank chat notification.</li>
              <li><strong>Booking and applications.</strong> Check availability, explain requirements, collect fields and create a draft that the user confirms.</li>
              <li><strong>Product guidance.</strong> Help a shopper find the right item or bundle based on stated needs, not invented claims.</li>
              <li><strong>Staff support.</strong> Summarise a conversation and suggest a reply for an agent, with sources and review before sending.</li>
            </ul>
            <div className="callout">
              <span className="callout-label">What we will not build</span>
              <p>
                Unsolicited mass messaging, a fake human that hides its nature, a
                promise of “fully autonomous” operations with no checks, or a workaround
                for WeChat platform rules. Those are not shortcuts; they are liabilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">Under the hood</p>
            <h2 className="content-aside-title">The parts that make it dependable.</h2>
            <p>
              A prompt can be written in an afternoon. These take a little longer, and
              they are the difference between a demo and a service your team trusts.
            </p>
          </aside>
          <div className="content-body">
            <div className="two-col" style={{ gap: "15px" }}>
              <div className="panel">
                <p className="panel-kicker">Knowledge</p>
                <h3 className="panel-title">Approved sources only</h3>
                <p>Parse the relevant documents and product data, respect permissions and include citations. If the answer is not in the corpus, say so and offer a person.</p>
              </div>
              <div className="panel">
                <p className="panel-kicker">Tools</p>
                <h3 className="panel-title">Typed, limited actions</h3>
                <p>Look up availability, create a lead, retrieve an order. Consequential actions require confirmation; every tool call is logged.</p>
              </div>
              <div className="panel">
                <p className="panel-kicker">Checks</p>
                <h3 className="panel-title">Evaluate before scale</h3>
                <p>A set of real questions with expected answers or behaviour, run after every change. Human review for the edge cases and low-confidence replies.</p>
              </div>
              <div className="panel">
                <p className="panel-kicker">Operations</p>
                <h3 className="panel-title">Logs, cost, ownership</h3>
                <p>Traces, token and tool costs per conversation, failure alerts and an owner on your side who can approve changes. No black box in production.</p>
              </div>
            </div>
            <p style={{ marginTop: "24px" }}>
              We choose the model against your privacy, latency, language and cost
              constraints. Hosted APIs or a private deployment are both possible. For
              deeper AI agent and forward-deployed engineering work, see{" "}
              <a href="https://greenfde.com/">GreenFDE</a>.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap faq-layout">
          <div className="faq-aside">
            <p className="eyebrow">Questions</p>
            <h2 className="section-title">Before you add AI to WeChat.</h2>
            <p>
              Bring a real repeated conversation. We will sketch the flow, the risks and a
              sensible first scope in the first call.
            </p>
            <p style={{ marginTop: "18px" }}>
              <Link className="text-link" href="/contact/">
                Describe the conversation <ArrowUpRight />
              </Link>
            </p>
          </div>
          <FaqList items={faqs} id="wechat-ai-faq" />
        </div>
      </section>

      <CtaBand
        title="Show us the conversation your team keeps repeating."
        body="Send us the trigger, the user and what a good answer looks like. We will tell you whether an AI assistant, a simple workflow, or a clearer FAQ is the right first move."
        subject="WeChat AI agent enquiry"
      />
    </>
  );
}
