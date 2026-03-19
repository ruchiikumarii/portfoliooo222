"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useOfferTimer } from "@/hooks/use-offer-timer"
import { OFFER_PRICES } from "@/lib/offer-pricing"

type Plan = {
  title: string
  priceKey?: keyof typeof OFFER_PRICES
  badge?: string
  description: string
  features?: string[]
  cta: string
  featured?: boolean
  fullWidth?: boolean
}

const plans: Plan[] = [
  {
    title: "Starter",
    priceKey: "starter",
    badge: "Best for startups",
    description: "Perfect for landing pages & simple business websites",
    features: [
      "Up to 3 pages",
      "Mobile responsive design",
      "Contact form",
      "Fast loading speed",
      "7-day delivery",
      "1 revision round",
    ],
    cta: "Get Started",
  },
  {
    title: "Growth",
    priceKey: "growth",
    badge: "Most Popular",
    description: "For businesses that need a complete, professional website",
    features: [
      "Up to 6 pages",
      "Mobile responsive design",
      "CMS integration (blog/portfolio)",
      "Contact form + WhatsApp button",
      "Smooth animations",
      "Razorpay or Stripe integration",
      "Google Analytics setup",
      "12-day delivery",
      "2 revision rounds",
    ],
    cta: "Get Started",
    featured: true,
  },
  {
    title: "Premium",
    priceKey: "premium",
    badge: "Best value",
    description: "Full custom website with modern design and advanced features",
    features: [
      "Up to 10 pages",
      "Custom animations & interactions",
      "Full CMS + blog setup",
      "Razorpay + Stripe payment integration",
      "Contact form + WhatsApp + Booking",
      "Google Analytics + Search Console",
      "Performance optimized",
      "Cross-browser compatible",
      "18-day delivery",
      "3 revision rounds",
      "30-day support",
    ],
    cta: "Get Started",
  },
  {
    title: "Got something bigger in mind?",
    description: "React Native mobile apps, custom web apps, MERN stack projects — let's discuss your requirements and build something amazing together.",
    cta: "Let's Discuss →",
    fullWidth: true,
  },
]

function PricingCard({ plan, index, isOfferActive }: { plan: Plan; index: number; isOfferActive: boolean }) {
  const isFeatured = Boolean(plan.featured)
  const isCustom = Boolean(plan.fullWidth && !plan.priceKey)
  const planPrice = plan.priceKey ? OFFER_PRICES[plan.priceKey] : null

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      viewport={{ once: true }}
      whileHover={{ y: -8, scale: 1.01 }}
      className={`relative rounded-2xl border p-6 md:p-7 backdrop-blur-md ${
        plan.fullWidth ? "md:col-span-2 lg:col-span-3" : ""
      } ${isFeatured ? "border-[#7C3AED]/60" : "border-white/10"}`}
      style={{
        background: isFeatured
          ? "linear-gradient(135deg, rgba(124,58,237,0.2) 0%, rgba(59,130,246,0.08) 100%)"
          : "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
        boxShadow: isFeatured
          ? "0 0 35px rgba(124,58,237,0.25), inset 0 1px 0 rgba(255,255,255,0.12)"
          : "0 24px 60px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.06)",
      }}
    >
      {plan.badge ? (
        <span
          className={`mb-4 inline-flex rounded-full px-3 py-1 text-xs font-medium ${
            isFeatured ? "bg-[#7C3AED]/25 text-[#c4b5fd]" : "bg-white/10 text-gray-300"
          }`}
        >
          {plan.badge}
        </span>
      ) : null}

      {planPrice && isOfferActive ? (
        <span className="mb-3 inline-flex rounded-full border border-[#14B8A6]/40 bg-[#14B8A6]/15 px-3 py-1 text-xs font-medium text-[#5eead4]">
          🔥 Launch Price
        </span>
      ) : null}

      <div className="mb-4 flex items-baseline justify-between gap-3">
        <h3 className="text-2xl font-bold text-white">{plan.title}</h3>
        {planPrice ? (
          isOfferActive ? (
            <p className="text-right">
              <span className="mr-2 text-xs sm:text-sm text-gray-500 line-through">{planPrice.regular}</span>
              <span className="text-xl font-semibold text-[#5eead4]">{planPrice.offer}</span>
            </p>
          ) : (
            <p className="text-xl font-semibold text-[#a78bfa]">{planPrice.regular}</p>
          )
        ) : null}
      </div>

      <p className="mb-6 text-sm leading-relaxed text-gray-300">{plan.description}</p>

      {plan.features ? (
        <ul className="mb-7 space-y-2.5">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-sm text-gray-300">
              <Check className="mt-0.5 h-4 w-4 text-[#10B981]" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      ) : null}

      <Button
        className={`w-full min-h-11 rounded-full py-5 text-sm font-medium transition-all duration-300 ${
          isFeatured || isCustom
            ? "bg-[#7C3AED] text-white hover:bg-[#6d28d9] hover:shadow-[0_0_30px_rgba(124,58,237,0.55)]"
            : "border border-white/20 bg-transparent text-white hover:bg-white/5"
        }`}
        variant={isFeatured || isCustom ? "default" : "outline"}
      >
        {plan.cta}
      </Button>
    </motion.div>
  )
}

export default function ServicesPricingSection() {
  const { isOfferActive } = useOfferTimer()

  return (
    <section id="services" className="relative px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32" style={{ backgroundColor: "#0a0a0a" }}>
      <div
        className="absolute top-16 left-0 h-[240px] w-[240px] sm:h-[320px] sm:w-[320px] lg:h-[420px] lg:w-[420px] rounded-full blur-[150px] opacity-20"
        style={{ background: "linear-gradient(135deg, #7C3AED 0%, #3B82F6 100%)" }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
            Services & <span className="text-[#7C3AED]">Pricing</span>
          </h2>
          <div className="mx-auto h-1 w-24 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#3B82F6]" />
          <p className="mx-auto mt-6 max-w-2xl text-gray-400">
            Simple, transparent pricing. No hidden costs.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <PricingCard key={`${plan.title}-${index}`} plan={plan} index={index} isOfferActive={isOfferActive} />
          ))}
        </div>
      </div>
    </section>
  )
}
