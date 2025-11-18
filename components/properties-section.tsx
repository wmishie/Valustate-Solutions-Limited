"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
// @ts-ignore: missing type declarations for 'lucide-react'
import { MapPin, Square, Eye, Building2, Phone, Bed, Bath, X, Home, MapIcon } from "lucide-react"
import { useState } from "react"

type Property = {
  id: number
  title: string
  location: string
  price: string
  area: string
  type: string
  status: string
  description: string
  images: string[]
  features: string[]
  rentPrice?: string
  bedrooms?: number
  bathrooms?: number
  groundFloor?: string[]
  upstairs?: string[]
  video?: string
}

const properties: Property[] = [
  {
    id: 1,
    title: "Prime Development Plot - Infinity Area",
    location: "Infinity Area, Eastern Bypass, Nairobi",
    price: "KSh 9,000,000",
    area: "1/4 Acre",
    type: "Land",
    status: "For Sale",
    description: "Suitable for high-rise development",
    images: ["/images/plot-infinity-1.jpg", "/images/plot-infinity-2.jpg", "/images/plot-infinity-3.jpg"],
    features: [
      "Quarter acre plot",
      "Prime location on Eastern Bypass",
      "Ideal for high-rise development",
      "Growing commercial area",
      "Good road access",
      "Utilities available",
    ],
    video: undefined,
  },
  {
    id: 2,
    title: "Premium Residential Plot - Kerarapon",
    location: "Kerarapon Suburb Area, Nairobi",
    price: "KSh 17,000,000",
    area: "0.1 Ha (1/4 Acre)",
    type: "Land",
    status: "For Sale",
    description: "Red soils, gentle gradient perfect for drainage",
    images: ["/images/plot-kerarapon.jpg"],
    features: [
      "Quarter acre (0.1 Ha) plot",
      "Premium red soils",
      "Gentle gradient for perfect drainage",
      "Developed and safe neighbourhood",
      "Excellent for residential development",
      "Established infrastructure",
    ],
    video: undefined,
  },
  {
    id: 3,
    title: "Luxury 7-Bedroom Maisonette - Kerarapon",
    location: "Kerarapon",
    price: "KSh 62,000,000",
    rentPrice: "KSh 400,000/month",
    area: "1/4 Acre",
    type: "Maisonette",
    status: "For Sale/Rent",
    description: "Modern 7 bedroom all ensuite plus DSQ maisonette with premium finishes",
    images: [
      "/images/maisonette-exterior-main.jpg",
      "/images/maisonette-living-room-alt.jpg",
      "/images/maisonette-bedroom.jpg",
      "/images/maisonette-kitchen-alt.jpg",
      "/images/maisonette-dining-alt.jpg",
    ],
    bedrooms: 7,
    bathrooms: 8,
    features: [
      "7 bedrooms all ensuite + DSQ",
      "Cabro paved driveway/parking",
      "Sunken lounge with gypsum finish",
      "Huge family room with fireplace",
      "All bedrooms with balconies",
      "Vanished wooden floors",
      "Modern luxurious lighting",
      "Instant hot showers",
      "10,000L elevated water tank",
      "Automated sliding gate",
      "Biodigester & septic tank",
      "Electric perimeter fence",
      "150m from tarmac road",
    ],
    groundFloor: [
      "Entrance Verandah",
      "Visitor's cloakroom",
      "3 ensuite bedrooms",
      "Sunken lounge",
      "Dining area",
      "Spacious kitchen with pantry",
    ],
    upstairs: [
      "Lobby area",
      "Family room with fireplace",
      "4 ensuite bedrooms with balconies",
      "2 additional study rooms",
    ],
    video: undefined,
  },
  {
    id: 4,
    title: "5-Bedroom Bungalow with Detached SQ",
    location: "Near Moi Forces Lanet, Nakuru",
    price: "KSh 12,000,000",
    area: "Large Compound",
    type: "Bungalow",
    status: "For Sale",
    description: "Spacious family home with detached servant quarters and garage",
    images: ["/images/bungalow-lanet.jpg", "/images/bungalow-lanet-entrance.jpg"],
    bedrooms: 5,
    bathrooms: 5,
    features: [
      "5 spacious bedrooms",
      "Detached servant quarters",
      "Garage included",
      "2 KMs from Moi Forces Lanet",
      "3 KMs from Nairobi Highway",
      "Well-maintained compound",
      "Mature landscaping",
      "Paved driveway",
      "Quiet residential area",
      "Stone construction",
      "Red tile roofing",
      "Established neighborhood",
    ],
    video: undefined,
  },
  {
    id: 5,
    title: "Premium Commercial Plot - Eastern Bypass",
    location: "Eastern Bypass, Nairobi",
    price: "KSh 230,000,000",
    area: "0.4592 Ha (1⅛ Acre)",
    type: "Commercial Land",
    status: "For Sale",
    description: "Large commercial plot fronting Eastern Bypass with excellent development potential",
    images: ["/images/plot-eastern-bypass-1.jpg", "/images/plot-eastern-bypass-2.jpg"],
    features: [
      "0.4592 Hectares (1⅛ acre)",
      "Prime Eastern Bypass frontage",
      "Perimeter wall installed",
      "Borehole on site",
      "Excellent road access",
      "High visibility location",
      "Commercial zoning",
      "Ideal for retail/office development",
      "Growing commercial corridor",
      "Utilities readily available",
      "Strategic investment location",
      "High appreciation potential",
    ],
    video: undefined,
  },
  {
    id: 6,
    title: "4-Bedroom Maisonette - Olive Inn",
    location: "Olive Inn, Nakuru",
    price: "KSh 21,000,000",
    area: "1/4 Acre",
    type: "Maisonette",
    status: "For Sale",
    description: "Elegant 4-bedroom maisonette in gated community with quality finishes",
    images: [
      "/images/maisonette-nakuru-exterior.jpg",
      "/images/maisonette-nakuru-kitchen.jpg",
      "/images/maisonette-nakuru-dining.jpg",
      "/images/maisonette-nakuru-bedroom.jpg",
      "/images/maisonette-nakuru-bathroom.jpg",
      "/images/maisonette-nakuru-staircase.jpg",
      "/images/maisonette-nakuru-kitchen-utility.jpg",
    ],
    bedrooms: 4,
    bathrooms: 4,
    features: [
      "4 spacious bedrooms",
      "Gated community security",
      "Quarter acre plot",
      "Two-story maisonette design",
      "Quality wooden finishes",
      "Modern kitchen with built-ins",
      "Elegant wooden staircase",
      "Well-maintained garden",
      "Mature trees and landscaping",
      "Quiet residential neighborhood",
      "Stone and painted exterior",
      "Red tile roofing",
      "Decorative window patterns",
      "Utility/laundry area",
      "Formal dining room",
      "Classic interior design",
    ],
    video: undefined,
  },
  {
    id: 7,
    title: "Stalled House Development - Thika Greens",
    location: "Thika Greens, Thika",
    price: "KSh 23,000,000",
    area: "1/2 Acre",
    type: "Development Project",
    status: "For Sale",
    description: "Stalled house with 2-bedroom DSQ and basement parking - approved drawings available",
    images: [
      "/images/stalled-house-thika-main.jpg",
      "/images/stalled-house-thika-construction.jpg",
      "/images/stalled-house-thika-basement.jpg",
     
      
    ],
    features: [
      "Half acre land parcel",
      "Two-story house structure (shell stage)",
      "2-bedroom DSQ included",
      "Basement parking facility",
      "Approved architectural drawings",
      "Approved building designs",
      "Cabro paving partially completed",
      "Concrete block construction",
      "External staircase with railings",
      "Development opportunity",
      "Selling as complete package",
      "Ready for finishing works",
      "Strategic Thika location",
      "Good neighborhood development",
      "Investment potential",
      "Completion financing available",
    ],
    video: undefined,
  },
]

export function PropertiesSection() {
  const [selectedProperty, setSelectedProperty] = useState<number | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleViewDetails = (propertyId: number) => {
    setSelectedProperty(propertyId)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedProperty(null)
  }

  const handleContactUs = (propertyId: number) => {
    window.location.href = "tel:+254724958470"
  }

  const handleViewMoreProperties = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const selectedPropertyData = selectedProperty ? properties.find((p) => p.id === selectedProperty) : null

  return (
    <>
      <section id="properties" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
              Featured <span className="text-primary">Properties</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Discover our handpicked selection of premium investment opportunities
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {properties.map((property) => (
              <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="relative">
                  {property.video ? (
                    <div className="relative">
                      <video className="w-full h-48 object-cover" controls poster={property.images[0]}>
                        <source src={property.video} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 gap-1">
                      {property.images.map((image, index) => (
                        <img
                          key={index}
                          src={image || "/placeholder.svg"}
                          alt={`${property.title} - View ${index + 1}`}
                          className="w-full h-32 object-cover"
                        />
                      ))}
                    </div>
                  )}
                  <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">{property.status}</Badge>
                </div>

                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">{property.title}</CardTitle>
                      <div className="flex items-center text-muted-foreground mb-2">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span className="text-sm">{property.location}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{property.description}</p>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-2xl font-bold text-primary">{property.price}</div>
                    {property.rentPrice && (
                      <div className="text-lg font-semibold text-green-600">Rent: {property.rentPrice}</div>
                    )}
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="flex justify-between items-center mb-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Square className="w-4 h-4 mr-1" />
                      <span>{property.area}</span>
                    </div>
                    <div className="flex items-center">
                      <Building2 className="w-4 h-4 mr-1" />
                      <span>{property.type}</span>
                    </div>
                  </div>

                  {property.bedrooms && (
                    <div className="flex justify-between items-center mb-4 text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <Bed className="w-4 h-4 mr-1" />
                        <span>{property.bedrooms} Bedrooms</span>
                      </div>
                      <div className="flex items-center">
                        <Bath className="w-4 h-4 mr-1" />
                        <span>{property.bathrooms} Bathrooms</span>
                      </div>
                    </div>
                  )}

                  <div className="mb-4">
                    <h4 className="font-semibold mb-2 text-sm">Key Features:</h4>
                    <div className="grid grid-cols-1 gap-1 text-xs text-muted-foreground max-h-32 overflow-y-auto">
                      {property.features.slice(0, 8).map((feature, index) => (
                        <div key={index} className="flex items-center">
                          <div className="w-1 h-1 bg-primary rounded-full mr-2 flex-shrink-0"></div>
                          <span>{feature}</span>
                        </div>
                      ))}
                      {property.features.length > 8 && (
                        <div className="text-xs text-primary font-medium">
                          +{property.features.length - 8} more features
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      className="flex-1 bg-transparent"
                      variant="outline"
                      onClick={() => handleViewDetails(property.id)}
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                    <Button
                      className="flex-1 bg-primary hover:bg-primary/90"
                      onClick={() => handleContactUs(property.id)}
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Contact Us
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" className="bg-primary hover:bg-primary/90" onClick={handleViewMoreProperties}>
              View More Properties
            </Button>
          </div>
        </div>
      </section>

      {isModalOpen && selectedPropertyData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
              <h2 className="text-2xl font-bold">{selectedPropertyData.title}</h2>
              <Button variant="ghost" size="sm" onClick={handleCloseModal}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="p-6">
              <div className="mb-6">
                {selectedPropertyData.video ? (
                  <video
                    className="w-full h-64 object-cover rounded-lg"
                    controls
                    poster={selectedPropertyData.images[0]}
                  >
                    <source src={selectedPropertyData.video} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    {selectedPropertyData.images.map((image, index) => (
                      <img
                        key={index}
                        src={image || "/placeholder.svg"}
                        alt={`${selectedPropertyData.title} - View ${index + 1}`}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Property Details</h3>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <MapPin className="w-5 h-5 mr-2 text-primary" />
                      <span>{selectedPropertyData.location}</span>
                    </div>
                    <div className="flex items-center">
                      <Square className="w-5 h-5 mr-2 text-primary" />
                      <span>{selectedPropertyData.area}</span>
                    </div>
                    <div className="flex items-center">
                      <Building2 className="w-5 h-5 mr-2 text-primary" />
                      <span>{selectedPropertyData.type}</span>
                    </div>
                    {selectedPropertyData.bedrooms && (
                      <>
                        <div className="flex items-center">
                          <Bed className="w-5 h-5 mr-2 text-primary" />
                          <span>{selectedPropertyData.bedrooms} Bedrooms</span>
                        </div>
                        <div className="flex items-center">
                          <Bath className="w-5 h-5 mr-2 text-primary" />
                          <span>{selectedPropertyData.bathrooms} Bathrooms</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4">Pricing</h3>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-primary">{selectedPropertyData.price}</div>
                    {selectedPropertyData.rentPrice && (
                      <div className="text-xl font-semibold text-green-600">Rent: {selectedPropertyData.rentPrice}</div>
                    )}
                    <Badge className="bg-primary text-primary-foreground">{selectedPropertyData.status}</Badge>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-3">Description</h3>
                <p className="text-muted-foreground">{selectedPropertyData.description}</p>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-3">Key Features</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {selectedPropertyData.features.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {selectedPropertyData.groundFloor && selectedPropertyData.upstairs && (
                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-3">Floor Plan</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center">
                        <Home className="w-4 h-4 mr-2" />
                        Ground Floor
                      </h4>
                      <div className="space-y-1">
                        {selectedPropertyData.groundFloor.map((room, index) => (
                          <div key={index} className="flex items-center text-sm">
                            <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>
                            <span>{room}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center">
                        <Home className="w-4 h-4 mr-2" />
                        Upstairs
                      </h4>
                      <div className="space-y-1">
                        {selectedPropertyData.upstairs.map((room, index) => (
                          <div key={index} className="flex items-center text-sm">
                            <div className="w-1 h-1 bg-primary rounded-full mr-2"></div>
                            <span>{room}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-4 pt-4 border-t">
                <Button
                  className="flex-1 bg-primary hover:bg-primary/90"
                  onClick={() => handleContactUs(selectedPropertyData.id)}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call +254724958470
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 bg-transparent"
                  onClick={() => {
                    const element = document.getElementById("contact")
                    if (element) {
                      handleCloseModal()
                      element.scrollIntoView({ behavior: "smooth" })
                    }
                  }}
                >
                  <MapIcon className="w-4 h-4 mr-2" />
                  Get More Info
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
