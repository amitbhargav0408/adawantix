"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Users,
  Crown,
  Brain,
  Target,
  Shield,
  CheckCircle,
  ArrowRight,
  Calendar,
  MessageSquare,
  FileText,
  Star
} from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    industry: "",
    phone: "",
    message: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission logic here
    console.log("Form submitted:", formData)
    alert("Thank you for your interest! We'll contact you within 24 hours to schedule your free ERP assessment.")
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6 text-blue-600" />,
      title: "Email Us",
      details: ["info@adwantix.com", "support@adwantix.com"],
      description: "We typically respond within 24 hours"
    },
    {
      icon: <Phone className="w-6 h-6 text-green-600" />,
      title: "Call Us",
      details: ["+1 (555) 123-4567", "+1 (555) 987-6543"],
      description: "Monday - Friday, 9 AM - 6 PM EST"
    },
    {
      icon: <MapPin className="w-6 h-6 text-purple-600" />,
      title: "Visit Us",
      details: ["123 Business Ave, Suite 100", "New York, NY 10001"],
      description: "By appointment only"
    }
  ]

  const services = [
    {
      title: "Free ERP Assessment",
      description: "Comprehensive analysis of your ERP requirements and challenges",
      icon: <FileText className="w-6 h-6 text-blue-600" />,
      duration: "2-3 hours"
    },
    {
      title: "ERP Implementation Consulting",
      description: "Expert guidance for your ERP implementation project",
      icon: <Brain className="w-6 h-6 text-green-600" />,
      duration: "Ongoing engagement"
    },
    {
      title: "Business Process Analysis",
      description: "Deep analysis and optimization of your business processes",
      icon: <Target className="w-6 h-6 text-purple-600" />,
      duration: "1-2 weeks"
    },
    {
      title: "Technical Implementation",
      description: "Full-scale ERPNext implementation and customization",
      icon: <Shield className="w-6 h-6 text-orange-600" />,
      duration: "3-9 months"
    }
  ]

  const whatToExpect = [
    {
      step: "1. Initial Consultation",
      description: "We'll discuss your business challenges and ERP requirements",
      icon: <MessageSquare className="w-6 h-6 text-blue-600" />
    },
    {
      step: "2. Business Analysis",
      description: "Comprehensive analysis of your current processes and requirements",
      icon: <FileText className="w-6 h-6 text-green-600" />
    },
    {
      step: "3. Solution Proposal",
      description: "Detailed proposal with timeline, costs, and expected outcomes",
      icon: <Star className="w-6 h-6 text-purple-600" />
    },
    {
      step: "4. Implementation",
      description: "Structured implementation with regular updates and milestones",
      icon: <Calendar className="w-6 h-6 text-orange-600" />
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-900 to-green-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-blue-600 text-white text-lg px-6 py-3 mb-6">
              <Users className="w-5 h-5 mr-2" />
              GET IN TOUCH
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Let's Discuss Your ERP Success
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Schedule your free ERP assessment and discover how we can ensure your implementation success
            </p>
            <div className="flex justify-center gap-4">
              <Badge variant="outline" className="border-blue-400 text-blue-400 text-lg px-4 py-2">
                Free Assessment
              </Badge>
              <Badge variant="outline" className="border-green-400 text-green-400 text-lg px-4 py-2">
                Expert Consultation
              </Badge>
              <Badge variant="outline" className="border-purple-400 text-purple-400 text-lg px-4 py-2">
                No Obligation
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-blue-900">
                Get in Touch
              </h2>
              <p className="text-lg text-muted-foreground">
                We're here to help you ensure your ERP implementation success
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {contactInfo.map((info, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="mb-4 flex justify-center">
                      {info.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-blue-900 mb-2">
                      {info.title}
                    </h3>
                    <div className="space-y-1 mb-3">
                      {info.details.map((detail, detailIndex) => (
                        <div key={detailIndex} className="text-sm text-muted-foreground">
                          {detail}
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {info.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form and Services */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl text-blue-900">
                      Schedule Free Assessment
                    </CardTitle>
                    <CardDescription>
                      Fill out the form below and we'll contact you within 24 hours
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                            Name *
                          </label>
                          <Input
                            id="name"
                            name="name"
                            type="text"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your full name"
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                            Email *
                          </label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="your@email.com"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
                            Company *
                          </label>
                          <Input
                            id="company"
                            name="company"
                            type="text"
                            required
                            value={formData.company}
                            onChange={handleChange}
                            placeholder="Company name"
                          />
                        </div>
                        <div>
                          <label htmlFor="industry" className="block text-sm font-medium text-gray-700 mb-1">
                            Industry
                          </label>
                          <select
                            id="industry"
                            name="industry"
                            value={formData.industry}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="">Select Industry</option>
                            <option value="manufacturing">Manufacturing</option>
                            <option value="pharmaceutical">Pharmaceutical</option>
                            <option value="steel">Steel</option>
                            <option value="textile">Textile</option>
                            <option value="food-beverage">Food & Beverage</option>
                            <option value="engineering">Engineering</option>
                            <option value="biotech">Biotech</option>
                            <option value="services">Project Services</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                          Phone
                        </label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="(555) 123-4567"
                        />
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                          Message
                        </label>
                        <Textarea
                          id="message"
                          name="message"
                          rows={4}
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us about your ERP requirements and challenges..."
                        />
                      </div>

                      <Button type="submit" size="lg" className="w-full bg-blue-600 hover:bg-blue-700">
                        Schedule Free Assessment
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Services */}
              <div>
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-green-900 mb-4">
                    Our Services
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Comprehensive ERP solutions tailored to your business needs
                  </p>
                </div>

                <div className="space-y-4">
                  {services.map((service, index) => (
                    <Card key={index} className="border-l-4 border-l-green-600">
                      <CardContent className="p-4">
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0">
                            {service.icon}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-green-900 mb-1">
                              {service.title}
                            </h4>
                            <p className="text-sm text-muted-foreground mb-2">
                              {service.description}
                            </p>
                            <div className="text-xs text-green-600">
                              Duration: {service.duration}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-purple-900">
                What to Expect
              </h2>
              <p className="text-lg text-muted-foreground">
                Our streamlined process to ensure your ERP success
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {whatToExpect.map((step, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="mb-4 flex justify-center">
                      {step.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-purple-900 mb-2">
                      {step.step}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-8">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">
                  Why Choose Adwantix?
                </h3>
                <div className="grid md:grid-cols-3 gap-6 mb-6">
                  <div className="flex items-center gap-2">
                    <Crown className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-medium">7+ Years Experience</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Brain className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-medium">Techno-Functional Expertise</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-purple-600" />
                    <span className="text-sm font-medium">Industry-Specific Solutions</span>
                  </div>
                </div>
                <p className="text-lg text-blue-700">
                  We're committed to ensuring your ERP implementation success through our proven methodology and deep expertise.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-green-900 to-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl mb-8 text-green-100">
              Don't wait - every day of delay costs your business money and opportunities
            </p>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 mb-8">
              <div className="text-2xl font-bold mb-4">
                Limited Time: Free ERP Assessment
              </div>
              <div className="text-lg mb-6">
                Discover exactly how much time and money you'll save with Adwantix
              </div>
              <Button asChild size="lg" className="bg-white text-green-900 hover:bg-gray-100">
                <Link href="/contact">
                  Get Started Now
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
            <p className="text-lg text-green-200">
              Contact Nikhil Pardeshi today for your free risk assessment and guaranteed success plan
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}