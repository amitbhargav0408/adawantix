"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  CheckCircle, 
  ArrowRight,
  Brain,
  Target,
  Shield,
  Crown,
  Users,
  Cog,
  BarChart,
  Zap,
  Award,
  TrendingUp,
  Database,
  Network,
  FileText,
  MessageSquare,
  Lightbulb
} from "lucide-react"

export default function OurAdvantagePage() {
  const adwantixStrengths = [
    {
      category: "Techno-Functional Excellence",
      icon: <Brain className="w-8 h-8 text-blue-600" />,
      description: "The perfect blend of business acumen and technical expertise",
      strengths: [
        {
          title: "Deep Frappe Framework Expertise",
          description: "Comprehensive understanding of ERPNext architecture, customization capabilities, and limitations",
          advantage: "Can deliver complex customizations that others cannot, while knowing what's realistically achievable",
          differentiator: "Most partners have only surface-level knowledge of the framework"
        },
        {
          title: "Business Process Reengineering Mastery",
          description: "Expertise in analyzing, optimizing, and transforming business processes before automation",
          advantage: "Ensures ERP implementation actually improves business efficiency, not just automates existing problems",
          differentiator: "Other partners skip BPR and automate broken processes"
        },
        {
          title: "Integration Specialization",
          description: "Extensive experience with ERPNext integrations, APIs, and third-party systems",
          advantage: "Creates truly connected ecosystems that eliminate manual processes and data silos",
          differentiator: "Limited integration experience leads to siloed implementations"
        }
      ]
    },
    {
      category: "Industry-Specific Knowledge",
      icon: <Target className="w-8 h-8 text-green-600" />,
      description: "Deep domain expertise across multiple industries",
      strengths: [
        {
          title: "Multi-Industry Expertise",
          description: "Deep domain knowledge across 7+ industries including manufacturing, pharma, and services",
          advantage: "Delivers industry-specific solutions rather than generic implementations",
          differentiator: "Most partners specialize in only 1-2 industries with limited depth"
        },
        {
          title: "Regulatory Compliance Experience",
          description: "Extensive experience with FDA, GMP, and other industry-specific regulatory requirements",
          advantage: "Ensures implementations meet compliance requirements while optimizing business processes",
          differentiator: "Generic partners lack regulatory expertise and compliance knowledge"
        },
        {
          title: "Best Practices Implementation",
          description: "Knowledge of industry best practices and ability to adapt them to specific client needs",
          advantage: "Clients benefit from proven approaches customized to their unique requirements",
          differentiator: "One-size-fits-all approach doesn't address specific industry needs"
        }
      ]
    },
    {
      category: "Execution Excellence",
      icon: <Shield className="w-8 h-8 text-purple-600" />,
      description: "Proven methodology and senior-led delivery",
      strengths: [
        {
          title: "Senior-Led Delivery",
          description: "Nikhil Pardeshi's direct involvement in every implementation with 7+ years experience",
          advantage: "Clients get expert-level attention and decision-making throughout the project",
          differentiator: "Most partners assign junior consultants who learn on client's time"
        },
        {
          title: "Comprehensive Methodology",
          description: "Proven implementation methodology covering all aspects from discovery to optimization",
          advantage: "Systematic approach that eliminates common failure points and ensures success",
          differentiator: "Ad-hoc approaches miss critical steps and lead to failure"
        },
        {
          title: "Change Management Excellence",
          description: "Structured approach to managing organizational change and user adoption",
          advantage: "Ensures high user adoption and realization of expected business benefits",
          differentiator: "Technical focus without change management leads to poor adoption"
        }
      ]
    }
  ]

  const keyDifferentiators = [
    {
      title: "Business-First Approach",
      description: "We start with business problems, not technical solutions",
      icon: <Target className="w-6 h-6 text-blue-600" />,
      points: [
        "Comprehensive business process analysis before technical design",
        "Stakeholder interviews and requirements workshops",
        "Business case development and ROI analysis",
        "Focus on solving actual business problems"
      ],
      competitorWeakness: "Most partners start with technical implementation without understanding business context"
    },
    {
      title: "Industry-Specific Solutions",
      description: "We don't do generic implementations - we solve industry-specific problems",
      icon: <BarChart className="w-6 h-6 text-green-600" />,
      points: [
        "7+ industry specializations with deep domain knowledge",
        "Industry-specific best practices and compliance requirements",
        "Customized solutions for unique industry challenges",
        "Regulatory expertise for regulated industries"
      ],
      competitorWeakness: "Most partners have limited industry knowledge and offer generic solutions"
    },
    {
      title: "Techno-Functional Expertise",
      description: "Unique combination of business strategy and technical execution",
      icon: <Brain className="w-6 h-6 text-purple-600" />,
      points: [
        "Team members with both business and technical backgrounds",
        "Business process reengineering expertise",
        "Deep understanding of ERPNext capabilities and limitations",
        "Ability to translate business needs into technical solutions"
      ],
      competitorWeakness: "Partners are either technical-only or lack deep business understanding"
    },
    {
      title: "Comprehensive Methodology",
      description: "Our proven methodology addresses all common failure points",
      icon: <Shield className="w-6 h-6 text-orange-600" />,
      points: [
        "Structured discovery and requirements gathering",
        "Business process reengineering before automation",
        "Comprehensive testing and quality assurance",
        "Structured change management and training",
        "Post-implementation support and optimization"
      ],
      competitorWeakness: "Partners often skip critical steps like BPR and change management"
    }
  ]

  const successMetrics = [
    {
      metric: "Deep Technical Expertise",
      description: "Comprehensive understanding of Frappe framework and ERPNext architecture",
      impact: "Ability to handle complex customizations and integrations"
    },
    {
      metric: "Business Process Focus",
      description: "Emphasis on optimizing processes before automation",
      impact: "Real business improvement rather than just technical implementation"
    },
    {
      metric: "Industry Knowledge",
      description: "Deep expertise across multiple industries and regulatory environments",
      impact: "Solutions that address specific industry challenges and requirements"
    },
    {
      metric: "Senior Involvement",
      description: "Expert-led delivery with experienced professionals",
      impact: "Higher quality solutions and better decision-making"
    },
    {
      metric: "Comprehensive Approach",
      description: "End-to-end methodology covering all aspects of implementation",
      impact: "Elimination of common failure points and higher success rates"
    },
    {
      metric: "Long-term Partnership",
      description: "Focus on ongoing optimization and support",
      impact: "Continuous improvement and long-term system health"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-900 to-green-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-blue-600 text-white text-lg px-6 py-3 mb-6">
              <Crown className="w-5 h-5 mr-2" />
              UNIQUE ADVANTAGE
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              The Adwantix Advantage
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Our unique strengths that ensure ERP implementation success
            </p>
            <div className="flex justify-center gap-4">
              <Badge variant="outline" className="border-blue-400 text-blue-400 text-lg px-4 py-2">
                Techno-Functional
              </Badge>
              <Badge variant="outline" className="border-green-400 text-green-400 text-lg px-4 py-2">
                Industry-Specific
              </Badge>
              <Badge variant="outline" className="border-purple-400 text-purple-400 text-lg px-4 py-2">
                Execution Excellence
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Key Differentiators */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-blue-900">
                Why Adwantix Stands Apart
              </h2>
              <p className="text-lg text-muted-foreground">
                Our key differentiators that set us apart from other ERPNext partners
              </p>
            </div>

            <div className="space-y-8">
              {keyDifferentiators.map((differentiator, index) => (
                <Card key={index} className="overflow-hidden">
                  <CardHeader className="bg-gradient-to-r from-blue-50 to-green-50">
                    <CardTitle className="text-xl flex items-center gap-2">
                      {differentiator.icon}
                      {differentiator.title}
                    </CardTitle>
                    <CardDescription className="text-lg">
                      {differentiator.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid lg:grid-cols-2 gap-8">
                      <div>
                        <h4 className="font-semibold text-green-700 mb-3">Our Approach:</h4>
                        <ul className="space-y-2">
                          {differentiator.points.map((point, pointIndex) => (
                            <li key={pointIndex} className="flex items-start gap-2">
                              <CheckCircle className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                              <span className="text-sm">{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-red-700 mb-3">Competitor Weakness:</h4>
                        <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                          <p className="text-sm text-red-700">
                            {differentiator.competitorWeakness}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Strengths */}
      <section className="py-16 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-green-900">
                Our Core Strengths
              </h2>
              <p className="text-lg text-muted-foreground">
                The specific capabilities that make Adwantix the preferred ERPNext partner
              </p>
            </div>

            <div className="space-y-12">
              {adwantixStrengths.map((category, index) => (
                <div key={index}>
                  <div className="flex items-center gap-3 mb-6">
                    {category.icon}
                    <h3 className="text-2xl font-bold text-green-900">
                      {category.category}
                    </h3>
                  </div>
                  <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
                    {category.description}
                  </p>
                  
                  <div className="grid md:grid-cols-3 gap-6">
                    {category.strengths.map((strength, strengthIndex) => (
                      <Card key={strengthIndex} className="h-full border-l-4 border-l-green-600 hover:shadow-lg transition-shadow">
                        <CardHeader>
                          <CardTitle className="text-lg text-green-900">
                            {strength.title}
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground mb-4">
                            {strength.description}
                          </p>
                          <div className="space-y-3">
                            <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                              <div className="text-xs font-semibold text-green-900 mb-1">
                                ADVANTAGE:
                              </div>
                              <div className="text-xs text-green-700">
                                {strength.advantage}
                              </div>
                            </div>
                            <div className="bg-orange-50 p-3 rounded-lg border border-orange-200">
                              <div className="text-xs font-semibold text-orange-900 mb-1">
                                DIFFERENTIATOR:
                              </div>
                              <div className="text-xs text-orange-700">
                                {strength.differentiator}
                              </div>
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

      {/* Success Metrics */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-purple-900">
                Success Metrics
              </h2>
              <p className="text-lg text-muted-foreground">
                How we measure and ensure implementation success
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {successMetrics.map((metric, index) => (
                <Card key={index} className="h-full text-center">
                  <CardContent className="p-6">
                    <div className="mb-4 flex justify-center">
                      <Award className="w-8 h-8 text-purple-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-purple-900 mb-3">
                      {metric.metric}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {metric.description}
                    </p>
                    <div className="bg-purple-50 p-3 rounded-lg border border-purple-200">
                      <div className="text-xs font-semibold text-purple-900">
                        IMPACT:
                      </div>
                      <div className="text-xs text-purple-700 mt-1">
                        {metric.impact}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The Adwantix Promise */}
      <section className="py-16 bg-gradient-to-r from-purple-900 to-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">
              The Adwantix Promise
            </h2>
            <p className="text-xl mb-8 text-purple-200">
              We don't just implement ERP systems - we ensure they deliver real business value
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <Brain className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                <div className="text-lg font-semibold mb-2">Expertise</div>
                <div className="text-sm text-purple-200">Deep technical and business knowledge</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <Target className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <div className="text-lg font-semibold mb-2">Focus</div>
                <div className="text-sm text-purple-200">Business outcomes over technical features</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <Shield className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                <div className="text-lg font-semibold mb-2">Commitment</div>
                <div className="text-sm text-purple-200">Long-term partnership and success</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-purple-900 hover:bg-gray-100">
                <Link href="/solutions">
                  See Our Solutions
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-purple-900">
                <Link href="/methodology">
                  Our Methodology
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}