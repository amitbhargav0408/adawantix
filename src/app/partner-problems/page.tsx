"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  ThumbsDown, 
  AlertTriangle, 
  ArrowRight,
  Users,
  Settings,
  Database,
  Network,
  FileText,
  Brain,
  Target,
  Wrench,
  MessageSquare,
  TrendingDown,
  XCircle,
  Shield
} from "lucide-react"

export default function PartnerProblemsPage() {
  const partnerWeaknesses = [
    {
      category: "Technical Capability Gaps",
      icon: <Settings className="w-6 h-6 text-red-600" />,
      description: "Most ERPNext partners lack the technical depth required for complex implementations",
      weaknesses: [
        {
          title: "Limited Technical Expertise",
          description: "Many partners have superficial knowledge of Frappe framework and ERPNext architecture",
          impact: "Inability to handle complex customizations, performance issues, and scalability challenges",
          example: "Partners often struggle with custom app development beyond basic modifications"
        },
        {
          title: "Poor Understanding of ERPNext Limitations",
          description: "Partners don't fully understand the platform's constraints and workarounds",
          impact: "Over-promising capabilities, unrealistic timelines, and failed implementations",
          example: "Promising features that require extensive customization without proper planning"
        },
        {
          title: "Inadequate Integration Experience",
          description: "Limited experience with third-party integrations and API development",
          impact: "Siloed systems, manual workarounds, and inability to create seamless workflows",
          example: "Unable to integrate with existing CRM, BI tools, or legacy systems"
        }
      ]
    },
    {
      category: "Business Understanding Deficits",
      icon: <Brain className="w-6 h-6 text-orange-600" />,
      description: "The critical gap between technical implementation and business value",
      weaknesses: [
        {
          title: "Technical-Only Mindset",
          description: "Focus on technical implementation without understanding business processes",
          impact: "Systems that work technically but don't solve actual business problems",
          example: "Implementing standard workflows without considering unique business requirements"
        },
        {
          title: "Limited Industry Knowledge",
          description: "Most partners specialize in only 1-2 industries, leading to generic solutions",
          impact: "One-size-fits-all implementations that don't address industry-specific requirements",
          example: "Using the same approach for manufacturing and service industries"
        },
        {
          title: "Poor Business Process Analysis",
          description: "Inability to analyze and improve business processes before automation",
          impact: "Automating inefficient processes instead of transforming them",
          example: "Automating broken workflows instead of reengineering them first"
        }
      ]
    },
    {
      category: "Execution and Delivery Issues",
      icon: <Wrench className="w-6 h-6 text-yellow-600" />,
      description: "Where the rubber meets the road - and often fails",
      weaknesses: [
        {
          title: "Inadequate Project Management",
          description: "Poor planning, resource allocation, and milestone tracking",
          impact: "Delayed implementations, budget overruns, and scope creep",
          example: "Missing deadlines by months due to poor resource planning"
        },
        {
          title: "Limited Quality Assurance",
          description: "Insufficient testing and quality control processes",
          impact: "Buggy implementations, data integrity issues, and user frustration",
          example: "Go-live with critical bugs that disrupt business operations"
        },
        {
          title: "Poor Post-Implementation Support",
          description: "Limited ongoing support and optimization capabilities",
          impact: "System degradation over time and inability to adapt to changing business needs",
          example: "Abandoning clients after go-live without proper support structure"
        }
      ]
    }
  ]

  const realWorldExamples = [
    {
      title: "The Manufacturing Disaster",
      problem: "Partner promised full manufacturing functionality but delivered basic inventory tracking",
      consequence: "Client lost $2M in production delays and had to hire another firm to fix the system",
      lesson: "Technical capability without industry knowledge leads to failure"
    },
    {
      title: "The Integration Nightmare",
      problem: "Partner couldn't integrate ERPNext with existing CRM and financial systems",
      consequence: "Manual data entry required, defeating the purpose of ERP implementation",
      lesson: "Integration expertise is critical, not optional"
    },
    {
      title: "The Training Failure",
      problem: "Partner provided generic training without industry-specific context",
      consequence: "Users couldn't adapt the system to their specific workflows",
      lesson: "Training must be tailored to actual business processes"
    }
  ]

  const warningSigns = [
    {
      sign: "Vague Proposals",
      description: "Proposals that lack specific technical details and implementation plans",
      risk: "Indicates lack of proper planning and technical expertise"
    },
    {
      sign: "Unrealistic Timelines",
      description: "Promising implementation in 3-6 months for complex requirements",
      risk: "Sets unrealistic expectations and leads to rushed implementation"
    },
    {
      sign: "Limited Industry References",
      description: "Can't provide case studies from your specific industry",
      risk: "May not understand your industry's unique challenges"
    },
    {
      sign: "Generic Demonstrations",
      description: "Showing the same demo to all prospects regardless of industry",
      risk: "Lacks industry-specific knowledge and customization capability"
    },
    {
      sign: "Poor Communication",
      description: "Slow response times and vague answers to technical questions",
      risk: "Indicates disorganization and lack of technical depth"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-orange-900 to-red-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-orange-600 text-white text-lg px-6 py-3 mb-6">
              <AlertTriangle className="w-5 h-5 mr-2" />
              PARTNER ANALYSIS
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              The ERPNext Partner Problem
            </h1>
            <p className="text-xl text-orange-100 mb-8">
              Why most ERPNext partners fail to deliver successful implementations
            </p>
            <div className="flex justify-center gap-4">
              <Badge variant="outline" className="border-orange-400 text-orange-400 text-lg px-4 py-2">
                Technical Gaps
              </Badge>
              <Badge variant="outline" className="border-red-400 text-red-400 text-lg px-4 py-2">
                Business Deficits
              </Badge>
              <Badge variant="outline" className="border-yellow-400 text-yellow-400 text-lg px-4 py-2">
                Execution Issues
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Warning Signs */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-orange-900">
                Red Flags to Watch For
              </h2>
              <p className="text-lg text-muted-foreground">
                Warning signs that indicate you're working with the wrong ERPNext partner
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {warningSigns.map((warning, index) => (
                <Card key={index} className="border-l-4 border-l-red-600 hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg text-red-900 flex items-center gap-2">
                      <XCircle className="w-5 h-5" />
                      {warning.sign}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      {warning.description}
                    </p>
                    <div className="bg-red-50 p-3 rounded-lg border border-red-200">
                      <div className="text-xs font-semibold text-red-900 mb-1">
                        RISK:
                      </div>
                      <div className="text-xs text-red-700">
                        {warning.risk}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partner Weaknesses */}
      <section className="py-16 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-orange-900">
                Critical Partner Weaknesses
              </h2>
              <p className="text-lg text-muted-foreground">
                The specific areas where most ERPNext partners fall short
              </p>
            </div>

            <div className="space-y-12">
              {partnerWeaknesses.map((category, index) => (
                <div key={index}>
                  <div className="flex items-center gap-3 mb-6">
                    {category.icon}
                    <h3 className="text-2xl font-bold text-orange-900">
                      {category.category}
                    </h3>
                  </div>
                  <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
                    {category.description}
                  </p>
                  
                  <div className="grid md:grid-cols-3 gap-6">
                    {category.weaknesses.map((weakness, weaknessIndex) => (
                      <Card key={weaknessIndex} className="border-l-4 border-l-orange-600 hover:shadow-lg transition-shadow">
                        <CardHeader>
                          <CardTitle className="text-lg text-orange-900">
                            {weakness.title}
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground mb-4">
                            {weakness.description}
                          </p>
                          <div className="bg-orange-50 p-3 rounded-lg border border-orange-200 mb-3">
                            <div className="text-xs font-semibold text-orange-900 mb-1">
                              IMPACT:
                            </div>
                            <div className="text-xs text-orange-700">
                              {weakness.impact}
                            </div>
                          </div>
                          <div className="bg-red-50 p-3 rounded-lg border border-red-200">
                            <div className="text-xs font-semibold text-red-900 mb-1">
                              EXAMPLE:
                            </div>
                            <div className="text-xs text-red-700">
                              {weakness.example}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Real World Examples */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-red-900">
                Real-World Consequences
              </h2>
              <p className="text-lg text-muted-foreground">
                Actual cases where partner weaknesses led to implementation failures
              </p>
            </div>

            <div className="space-y-8">
              {realWorldExamples.map((example, index) => (
                <Card key={index} className="border-l-4 border-l-red-600">
                  <CardHeader>
                    <CardTitle className="text-xl text-red-900">
                      {example.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-6">
                      <div>
                        <h4 className="font-semibold text-red-700 mb-2">Problem</h4>
                        <p className="text-sm text-muted-foreground">
                          {example.problem}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-orange-700 mb-2">Consequence</h4>
                        <p className="text-sm text-muted-foreground">
                          {example.consequence}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-green-700 mb-2">Lesson</h4>
                        <p className="text-sm text-muted-foreground">
                          {example.lesson}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The Solution */}
      <section className="py-16 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6 text-green-900">
              There Is a Better Way
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Adwantix addresses all these weaknesses through our unique approach
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <Card className="text-center">
                <CardContent className="p-6">
                  <Brain className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-blue-900 mb-2">
                    Techno-Functional
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Business strategy + technical execution
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="p-6">
                  <Target className="w-12 h-12 text-green-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-green-900 mb-2">
                    Industry-Specific
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    7+ industries of deep expertise
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="p-6">
                  <Shield className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-purple-900 mb-2">
                    Proven Methodology
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Comprehensive implementation framework
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                <Link href="/our-advantage">
                  Our Solution
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-green-600 text-green-600 hover:bg-green-50">
                <Link href="/methodology">
                  Our Methodology
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-slate-900 to-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">
              Don't Risk Your Implementation
            </h2>
            <p className="text-xl mb-8 text-blue-200">
              Choose a partner who addresses all the critical failure points
            </p>
            <Button asChild size="lg" className="bg-white text-blue-900 hover:bg-gray-100">
              <Link href="/contact">
                Schedule Free Assessment
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}