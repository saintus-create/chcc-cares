import { Layout } from "@/components/layout";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Link } from "wouter";
import { Check, Info, HelpCircle, Shield, Zap, Building2 } from "lucide-react";

const plans = [
  {
    name: "Personal",
    price: "Free",
    priceNote: "Forever",
    popular: false,
    icon: Zap,
    description: "Perfect for individuals and personal projects.",
    features: ["Lifetime free", "Up to 3 users", "Unlimited Pages", "Astro Sub domain", "Basic Integrations", "Community Support"],
    button: { text: "Get Started", href: "/contact" },
    style: "outline" as const,
  },
  {
    name: "Startup",
    price: "$19",
    priceNote: "per month",
    popular: true,
    icon: Shield,
    description: "For growing teams that need more power and flexibility.",
    features: ["All Free Features", "Up to 20 users", "20 Custom domains", "Unlimited Collaborators", "Advanced Integrations", "Priority Support"],
    button: { text: "Get Started", href: "/contact" },
    style: "default" as const,
  },
  {
    name: "Enterprise",
    price: "Custom",
    priceNote: "Contact us",
    popular: false,
    icon: Building2,
    description: "Tailored solutions for large organizations with complex needs.",
    features: ["All Pro Features", "Unlimited Custom domains", "99.99% Uptime SLA", "SAML & SSO Integration", "Dedicated Account Manager", "24/7 Phone Support"],
    button: { text: "Contact us", href: "/contact" },
    style: "outline" as const,
  },
];

const pricingFaqs = [
  { q: "Can I change plans later?", a: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle." },
  { q: "Is there a free trial?", a: "The Personal plan is free forever. For Startup and Enterprise plans, we offer a 14-day free trial with no credit card required." },
  { q: "What payment methods do you accept?", a: "We accept all major credit cards, ACH bank transfers, and purchase orders for Enterprise customers." },
  { q: "Do you offer nonprofit discounts?", a: "Yes, registered nonprofits and educational institutions receive a 50% discount on all paid plans. Contact us to apply." },
];

export default function Pricing() {
  return (
    <Layout>
      {/* Page header */}
      <div className="bg-[#0d0d0d] border-b border-white/10">
        <Container className="py-10 text-center">
          <div className="inline-block border border-white/15 px-3 py-1 mb-3">
            <span className="t-body text-xs font-semibold uppercase tracking-widest">Pricing</span>
          </div>
          <h1 className="text-4xl font-bold text-white">Simple &amp; Predictable pricing.</h1>
          <p className="mt-3 t-sub text-base max-w-xl mx-auto">No hidden fees. No surprises. Pick a plan and start building.</p>
        </Container>
      </div>

      <div className="bg-[#121212]">
        <Container className="py-12">
          {/* Trust banner */}
          <div className="border-l-4 border-l-[#005ea2] bg-[#1a1a1a] border border-white/10 p-4 mb-10 max-w-3xl mx-auto flex items-start gap-3">
            <Info className="w-4 h-4 t-sub shrink-0 mt-0.5" />
            <p className="text-sm t-body">
              <strong className="text-white">All plans include:</strong> SSL certificates, automated backups, 99.9% uptime SLA, and GDPR-compliant data handling.
            </p>
          </div>

          {/* Pricing cards */}
          <div className="grid md:grid-cols-3 gap-px bg-white/5 border border-white/5 max-w-5xl mx-auto mb-16">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex flex-col p-6 ${plan.popular ? "bg-[#1a1a1a]" : "bg-[#121212]"}`}
                data-testid={`card-pricing-${plan.name.toLowerCase()}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                    <span className="bg-[#005ea2] text-white text-xs font-bold uppercase tracking-widest px-4 py-1">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="flex items-center gap-3 mb-3 pt-2">
                  <div className={`w-9 h-9 flex items-center justify-center border ${plan.popular ? "border-[#005ea2] bg-[#005ea2]" : "border-white/10 bg-[#1e1e1e]"}`}>
                    <plan.icon className="w-4 h-4 text-white" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                </div>
                <p className="text-sm t-sub leading-relaxed mb-4">{plan.description}</p>

                <div className="mb-4">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-white" data-testid={`text-price-${plan.name.toLowerCase()}`}>
                      {plan.price}
                    </span>
                    {plan.price !== "Custom" && plan.price !== "Free" && (
                      <span className="t-sub text-sm">/mo</span>
                    )}
                  </div>
                  <p className="text-xs t-muted mt-1">{plan.priceNote}</p>
                </div>

                <div className="border-t border-white/10 my-4" />

                <ul className="space-y-3 flex-1 mb-6" aria-label={`${plan.name} plan features`}>
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm t-body"
                      data-testid={`feature-${plan.name.toLowerCase()}-${feature.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      <Check className="w-4 h-4 t-muted shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full font-semibold py-3 rounded-none ${
                    plan.style === "default"
                      ? "bg-[#005ea2] text-white hover:bg-[#1a4480]"
                      : "border border-white/20 text-white bg-transparent hover:bg-white/5"
                  }`}
                  variant={plan.style === "default" ? "default" : "outline"}
                  asChild
                  data-testid={`button-plan-${plan.name.toLowerCase()}`}
                >
                  <Link href={plan.button.href}>{plan.button.text}</Link>
                </Button>
              </div>
            ))}
          </div>

          {/* Enterprise extras */}
          <div className="max-w-5xl mx-auto mb-16">
            <div className="bg-[#1a1a1a] border border-white/10 p-6">
              <div className="flex items-center gap-2 mb-4">
                <h3 className="font-semibold text-white text-base">
                  Enterprise includes everything, plus:
                </h3>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button aria-label="More info about enterprise features" data-testid="tooltip-enterprise">
                        <HelpCircle className="w-4 h-4 t-muted" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="text-xs max-w-48">Enterprise plans are fully customized. Contact our sales team for pricing and feature details.</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
                {["Custom SLA agreements", "Dedicated infrastructure", "White-label options", "Legal & compliance support"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm t-body">
                    <Check className="w-3.5 h-3.5 t-muted shrink-0" aria-hidden="true" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pricing FAQ */}
          <div className="max-w-3xl mx-auto pb-16">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">Pricing questions</h2>
            <Accordion type="single" collapsible className="border-t border-white/10" data-testid="accordion-pricing-faq">
              {pricingFaqs.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`pricing-${i}`}
                  className="border-b border-white/10"
                  data-testid={`accordion-pricing-${i}`}
                >
                  <AccordionTrigger className="text-left font-semibold text-[#f0f0f0] py-4 hover:text-white hover:no-underline hover:bg-white/5 px-0">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="t-sub leading-relaxed pb-4">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Container>
      </div>
    </Layout>
  );
}
