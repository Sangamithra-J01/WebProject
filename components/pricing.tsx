import { Button } from "@/components/ui/button"
import { Check, Sparkles } from "lucide-react"

const plans = [
  {
    name: "Starter",
    price: "$49",
    period: "/month",
    description: "Perfect for small teams and startups",
    features: [
      "Up to 10,000 API calls/month",
      "Basic neural network models",
      "Email support",
      "Standard security",
      "1 GB data storage",
    ],
    highlighted: false,
  },
  {
    name: "Professional",
    price: "$149",
    period: "/month",
    description: "Most popular for growing businesses",
    features: [
      "Up to 100,000 API calls/month",
      "Advanced AI models",
      "Priority support 24/7",
      "Enterprise security",
      "10 GB data storage",
      "Custom integrations",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "$499",
    period: "/month",
    description: "For large-scale operations",
    features: [
      "Unlimited API calls",
      "All AI models + custom training",
      "Dedicated account manager",
      "Military-grade security",
      "Unlimited storage",
      "Custom integrations",
      "SLA guarantee",
    ],
    highlighted: false,
  },
]

export default function Pricing() {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            Simple,{" "}
            <span className="bg-clip-text text-transparent bg-[linear-gradient(90deg,#8be9fd,#ff79c6)]">
              Transparent
            </span>{" "}
            Pricing
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
            Choose the perfect plan for your AI journey
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative p-8 rounded-3xl backdrop-blur-xl border transition-all duration-300 hover:-translate-y-2 ${
                plan.highlighted
                  ? "bg-card/80 border-primary shadow-2xl shadow-primary/20 scale-105"
                  : "bg-card/60 border-border hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-primary-foreground text-sm font-semibold flex items-center gap-1 shadow-lg">
                  <Sparkles className="w-3 h-3" />
                  Most Popular
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground">{plan.description}</p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-bold text-white">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>

                <Button
                  className={`w-full ${
                    plan.highlighted
                      ? "bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/50"
                      : "bg-muted hover:bg-muted/80 text-foreground"
                  }`}
                  size="lg"
                >
                  Get Started
                </Button>

                <div className="space-y-3 pt-6 border-t border-border">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <Check
                        className={`w-5 h-5 mt-0.5 flex-shrink-0 ${plan.highlighted ? "text-primary" : "text-muted-foreground"}`}
                      />
                      <span className="text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
