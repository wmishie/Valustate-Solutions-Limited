import { Card, CardContent } from "@/components/ui/card"
import { Award, Users, Building, TrendingUp } from "lucide-react"

const stats = [
  {
    icon: Building,
    number: "500+",
    label: "Properties Valued",
    description: "Successfully valued properties across Kenya",
  },
  {
    icon: Users,
    number: "300+",
    label: "Happy Clients",
    description: "Satisfied customers who trust our services",
  },
  {
    icon: TrendingUp,
    number: "98%",
    label: "Success Rate",
    description: "Client satisfaction and successful deals",
  },
  {
    icon: Award,
    number: "A+",
    label: "Rating",
    description: "Excellent service quality and professionalism",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
              About <span className="text-primary">Ibiza Valuers and Realtors Limited</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed text-pretty">
              Located at the prestigious 6th floor of View Park Towers in Nairobi, Ibiza Valuers and Realtors Limited is your
              trusted partner in property valuations and real estate access. We connect discerning clients with premium
              investment opportunities across Kenya.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed text-pretty">
              Our team of certified professionals provides comprehensive services including property valuations,
              investment advisory, and real estate transactions. We pride ourselves on delivering exceptional results
              and maintaining the highest standards of professionalism in the Kenyan real estate market.
            </p>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-foreground">Certified Property Valuers</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-foreground">Licensed Real Estate Agents</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-foreground">Property managers</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-foreground">Investment appraisals</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-foreground">Market and Feasibility researchers</span>
              </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-foreground">Conveyancy</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                  <div className="font-semibold mb-2">{stat.label}</div>
                  <div className="text-sm text-muted-foreground">{stat.description}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
    </section>
  )
}
