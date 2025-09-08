import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Building, Calculator, TrendingUp, Users, Shield, MapPin } from "lucide-react"

const services = [
  {
    icon: Calculator,
    title: "Property Valuation",
    description:
      "Professional property valuations for residential, commercial, industrial, agricultural, vacant, mixed use, and hospitality properties using industry-standard methodologies.",
  },
  {
    icon: Building,
    title: "Real Estate Sales",
    description:
      "Comprehensive real estate sales services connecting buyers with premium properties across Nairobi and Kenya.",
  },
  {
    icon: TrendingUp,
    title: "Investment Advisory",
    description:
      "Expert investment advisory services to help you make informed decisions in the Kenyan real estate market.",
  },
  {
    icon: Users,
    title: "Property Management",
    description: "Full-service property management solutions for landlords and property investors.",
  },
  {
    icon: Shield,
    title: "Legal Support",
    description: "Comprehensive legal support for property transactions, ensuring secure and compliant deals.",
  },
  {
    icon: MapPin,
    title: "Market and Feasibility Studies",
    description:
      "Comprehensive market and feasibility studies to identify the best investment opportunities and assess project viability.",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Our <span className="text-primary">Professional Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Comprehensive real estate solutions tailored to meet your investment and property needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300 border-border/50">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
