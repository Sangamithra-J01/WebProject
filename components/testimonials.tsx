import Image from "next/image"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CTO at TechVision",
    avatar: "/professional-woman-tech-executive.png",
    content:
      "AstraNova AI has revolutionized how we approach machine learning. The adaptive algorithms are simply phenomenal.",
  },
  {
    name: "Marcus Rodriguez",
    role: "AI Director at DataFlow",
    avatar: "/professional-tech-director.png",
    content:
      "The speed and accuracy are unmatched. Our processing time decreased by 85% after implementing AstraNova AI.",
  },
  {
    name: "Emily Watson",
    role: "Founder at NeuralStart",
    avatar: "/professional-woman-tech-founder.jpg",
    content:
      "Security and performance in one package. AstraNova AI exceeded all our expectations for enterprise AI solutions.",
  },
  {
    name: "David Kim",
    role: "Lead Engineer at CloudScale",
    avatar: "/professional-man-tech-engineer.jpg",
    content: "The best AI platform we've used. The self-learning capabilities have transformed our entire workflow.",
  },
]

export default function Testimonials() {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            Trusted by{" "}
            <span className="bg-clip-text text-transparent bg-[linear-gradient(90deg,#bd93f9,#ff79c6)]">
              Industry Leaders
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
            See what innovators are saying about AstraNova AI
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="group relative p-6 rounded-2xl bg-card/60 backdrop-blur-xl border border-border hover:border-secondary/50 transition-all duration-300 hover:shadow-xl hover:shadow-secondary/10 hover:-translate-y-1"
            >
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-secondary/0 to-accent/0 group-hover:from-secondary/10 group-hover:to-accent/10 transition-all duration-300" />

              <div className="relative space-y-4">
                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-secondary/50">
                    <Image
                      src={testimonial.avatar || "/placeholder.svg"}
                      alt={`${testimonial.name}, ${testimonial.role}`}
                      width={48}
                      height={48}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-white">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed">"{testimonial.content}"</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
