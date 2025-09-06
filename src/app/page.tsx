"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  AlertTriangle, 
  Settings, 
  Users, 
  CheckCircle, 
  Brain, 
  Target, 
  Shield,
  Crown,
  ArrowRight,
  BarChart,
  Lightbulb,
  TrendingUp,
  Zap
} from "lucide-react"

export default function Home() {
  const keyProblems = [
    {
      icon: <AlertTriangle className="w-8 h-8 text-red-500" />,
      title: "Poor Planning",
      description: "Unclear requirements and unrealistic expectations lead to scope creep and failure"
    },
    {
      icon: <Settings className="w-8 h-8 text-orange-500" />,
      title: "Technical Issues",
      description: "Limited expertise and poor implementation create unstable systems"
    },
    {
      icon: <Users className="w-8 h-8 text-yellow-500" />,
      title: "People Problems",
      description: "Poor change management and training result in low user adoption"
    }
  ]

  const ourAdvantages = [
    {
      icon: <Brain className="w-8 h-8 text-blue-500" />,
      title: "Techno-Functional",
      description: "Unique combination of business strategy and technical execution"
    },
    {
      icon: <Target className="w-8 h-8 text-green-500" />,
      title: "Industry-Specific",
      description: "7+ industries of deep domain knowledge and expertise"
    },
    {
      icon: <Shield className="w-8 h-8 text-purple-500" />,
      title: "Proven Methodology",
      description: "Comprehensive framework addressing all failure points"
    }
  ]

  const quickStats = [
    { label: "Industries Served", value: "7+", icon: <BarChart className="w-6 h-6" /> },
    { label: "Years Experience", value: "7+", icon: <Crown className="w-6 h-6" /> },
    { label: "Success Rate", value: "High", icon: <CheckCircle className="w-6 h-6" /> },
    { label: "Implementation Focus", value: "Excellence", icon: <TrendingUp className="w-6 h-6" /> }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto text-center">
            <div className="mb-6">
              <Badge className="bg-orange-500 text-white text-lg px-6 py-3 mb-4">
                <AlertTriangle className="w-5 h-5 mr-2" />
                THE ERP IMPLEMENTATION CRISIS
              </Badge>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Why Most ERP Implementations Fail
            </h1>
            <h2 className="text-2xl md:text-3xl mb-8 text-blue-200">
              And How Adwantix Ensures Your Success
            </h2>
            
            <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
              {keyProblems.map((problem, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-colors">
                  <div className="mb-4">{problem.icon}</div>
                  <div className="text-lg font-semibold mb-2">{problem.title}</div>
                  <div className="text-sm text-blue-200">{problem.description}</div>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                <Link href="/erp-crisis">
                  Understand the Crisis
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-slate-900">
                <Link href="/our-advantage">
                  Our Solution
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-slate-900">
                The Adwantix Difference
              </h2>
              <p className="text-xl text-muted-foreground">
                Our unique approach addresses the root causes of ERP failure
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {ourAdvantages.map((advantage, index) => (
                <Card key={index} className="h-full hover:shadow-lg transition-shadow border-l-4 border-l-blue-600">
                  <CardHeader className="text-center">
                    <div className="mb-4">{advantage.icon}</div>
                    <CardTitle className="text-xl">{advantage.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-center">
                      {advantage.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center">
              <Button asChild size="lg" className="bg-green-600 hover:bg-green-700">
                <Link href="/methodology">
                  Explore Our Methodology
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-slate-900">
                By The Numbers
              </h2>
              <p className="text-lg text-muted-foreground">
                Our experience and focus areas
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {quickStats.map((stat, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="flex justify-center mb-4 text-blue-600">
                      {stat.icon}
                    </div>
                    <div className="text-2xl font-bold text-slate-900 mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Problem-Solution Preview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-slate-900">
                Problem → Solution Framework
              </h2>
              <p className="text-xl text-muted-foreground">
                How we address critical ERP implementation challenges
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              <Card className="border-l-4 border-l-red-600">
                <CardHeader>
                  <CardTitle className="text-lg text-red-900">Poor Requirements</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Partners accept vague requirements and proceed with implementation
                  </p>
                  <Link href="/solutions" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    See Our Solution →
                  </Link>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-orange-600">
                <CardHeader>
                  <CardTitle className="text-lg text-orange-900">Inadequate BPR</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Most partners skip business process reengineering and automate existing problems
                  </p>
                  <Link href="/solutions" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    See Our Solution →
                  </Link>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-yellow-600">
                <CardHeader>
                  <CardTitle className="text-lg text-yellow-900">Poor User Adoption</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Insufficient training and change management leads to implementation failure
                  </p>
                  <Link href="/solutions" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    See Our Solution →
                  </Link>
                </CardContent>
              </Card>
            </div>

            <div className="text-center">
              <Button asChild size="lg" className="bg-purple-600 hover:bg-purple-700">
                <Link href="/solutions">
                  View All Solutions
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Expertise */}
      <section className="py-16 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-green-900">
                Industry-Specific Expertise
              </h2>
              <p className="text-xl text-muted-foreground">
                Deep domain knowledge across multiple industries
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {[
                "Steel Manufacturing",
                "Pharmaceutical", 
                "Textile",
                "Food & Beverage",
                "Engineering",
                "Automobile",
                "Biotech",
                "Project Services"
              ].map((industry, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <Lightbulb className="w-8 h-8 text-green-600 mx-auto mb-4" />
                    <div className="font-semibold text-green-900">{industry}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center">
              <Button asChild size="lg" className="bg-green-600 hover:bg-green-700">
                <Link href="/industries">
                  Explore Industries
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-slate-900 to-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">
              Ready to Ensure Your ERP Success?
            </h2>
            <p className="text-xl mb-8 text-blue-200">
              Don't let your ERP implementation become another failure statistic
            </p>
            
            <div className="bg-blue-800 p-8 rounded-lg mb-8">
              <div className="text-2xl font-bold mb-4">
                Schedule Your Free ERP Assessment
              </div>
              <div className="text-lg mb-6">
                Let us analyze your requirements and show you how we'll ensure your success
              </div>
              <Button asChild size="lg" className="bg-white text-blue-900 hover:bg-gray-100">
                <Link href="/contact">
                  Get Started Today
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
            
            <p className="text-lg text-blue-200">
              Contact Nikhil Pardeshi today to discuss your ERP implementation requirements
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}