import { Brain, Zap, Shield, Sparkles } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "Neural Intelligence",
    description:
      "Advanced neural networks that learn and adapt to your unique business needs with unprecedented accuracy.",
    color: "text-primary",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Process millions of data points in milliseconds with our optimized quantum-inspired algorithms.",
    color: "text-secondary",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Military-grade encryption and compliance with global security standards to protect your data.",
    color: "text-accent",
  },
  {
    icon: Sparkles,
    title: "Adaptive Learning",
    description: "Self-improving AI that continuously evolves and optimizes based on real-time performance metrics.",
    color: "text-primary",
  },
]

export default function Features() {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            Cutting-Edge{" "}
            <span className="bg-clip-text text-transparent bg-[linear-gradient(90deg,#8be9fd,#bd93f9)]">Features</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
            Harness the power of next-generation AI technology designed for the future
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative p-6 rounded-2xl bg-card/60 backdrop-blur-xl border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1"
            >
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/10 group-hover:via-secondary/10 group-hover:to-accent/10 transition-all duration-300" />

              <div className="relative space-y-4">
                <div
                  className={`w-12 h-12 rounded-xl bg-muted/50 flex items-center justify-center ${feature.color} group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className="w-6 h-6" />
                </div>

                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>

                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
