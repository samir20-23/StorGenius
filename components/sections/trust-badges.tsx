import { Shield, Truck, RotateCcw, Award } from "lucide-react"

const badges = [
  {
    icon: Shield,
    title: "100% Authentic",
    description: "Every watch is verified genuine",
  },
  {
    icon: Truck,
    title: "Free Shipping",
    description: "On orders over $500",
  },
  {
    icon: RotateCcw,
    title: "30-Day Returns",
    description: "Hassle-free return policy",
  },
  {
    icon: Award,
    title: "2-Year Warranty",
    description: "Full manufacturer warranty",
  },
]

export function TrustBadges() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {badges.map((badge) => (
            <div key={badge.title} className="glass rounded-2xl p-6 text-center hover:bg-primary/5 transition-colors">
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <badge.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">{badge.title}</h3>
              <p className="text-sm text-muted-foreground">{badge.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
