"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  CheckCircle, 
  ArrowRight,
  AlertTriangle,
  Lightbulb,
  Target,
  Shield,
  Users,
  Settings,
  Database,
  FileText,
  MessageSquare,
  Brain,
  Zap,
  TrendingUp,
  BarChart
} from "lucide-react"

export default function SolutionsPage() {
  const problemSolutionFramework = [
    {
      problem: "Poorly Defined Requirements",
      partnerFailure: "Partners accept vague requirements and proceed with implementation without proper analysis",
      adwantixSolution: "Comprehensive business process analysis and requirement engineering",
      outcome: "Clear scope, realistic expectations, and solutions that address actual business needs",
      icon: <FileText className="w-6 h-6 text-red-600" />
    },
    {
      problem: "Inadequate Business Process Reengineering",
      partnerFailure: "Partners automate existing processes without optimization or improvement",
      adwantixSolution: "Business process analysis and optimization before automation",
      outcome: "Improved efficiency, not just automated inefficiency",
      icon: <BarChart className="w-6 h-6 text-orange-600" />
    },
    {
      problem: "Technical Implementation Issues",
      partnerFailure: "Limited technical expertise leads to poor customizations and performance issues",
      adwantixSolution: "Deep Frappe framework expertise and best practices",
      outcome: "Robust, scalable, and high-performing implementations",
      icon: <Settings className="w-6 h-6 text-yellow-600" />
    },
    {
      problem: "Poor User Adoption",
      partnerFailure: "Insufficient training and change management lead to low user acceptance",
      adwantixSolution: "Comprehensive change management and user training programs",
      outcome: "High user adoption and realization of business benefits",
      icon: <Users className="w-6 h-6 text-green-600" />
    },
    {
      problem: "Inadequate Post-Implementation Support",
      partnerFailure: "Limited ongoing support and optimization capabilities after go-live",
      adwantixSolution: "Dedicated support team and continuous optimization approach",
      outcome: "Long-term system health and continuous improvement",
      icon: <Shield className="w-6 h-6 text-blue-600" />
    }
  ]

  const solutionHighlights = [
    {
      title: "Discovery & Analysis",
      description: "Thorough business process mapping and requirements gathering",
      activities: [
        "Stakeholder interviews and workshops",
        "Current state process mapping",
        "Gap analysis and requirements documentation",
        "Business case development and ROI analysis"
      ],
      icon: <Target className="w-8 h-8 text-purple-600" />
    },
    {
      title: "Business Process Reengineering",
      description: "Optimize processes before automating them",
      activities: [
        "Process analysis and optimization",
        "Best practices research and application",
        "Future state process design",
        "Change impact assessment"
      ],
      icon: <BarChart className="w-8 h-8 text-green-600" />
    },
    {
      title: "Technical Implementation",
      description: "Expert technical execution with deep framework knowledge",
      activities: [
        "System configuration and customization",
        "Data migration and cleansing",
        "Integration development",
        "Custom app development"
      ],
      icon: <Settings className="w-8 h-8 text-blue-600" />
    },
    {
      title: "Change Management",
      description: "Ensuring user adoption and organizational readiness",
      activities: [
        "Change impact analysis",
        "Communication planning",
        "Training program development",
        "User adoption strategies"
      ],
      icon: <Users className="w-8 h-8 text-orange-600" />
    },
    {
      title: "Quality Assurance",
      description: "Comprehensive testing and quality control",
      activities: [
        "Unit and integration testing",
        "User acceptance testing",
        "Performance testing",
        "Data validation"
      ],
      icon: <Shield className="w-8 h-8 text-red-600" />
    },
    {
      title: "Deployment & Support",
      description: "Smooth go-live and ongoing optimization",
      activities: [
        "Go-live planning and execution",
        "Post-go-live support",
        "System optimization",
        "Continuous improvement"
      ],
      icon: <TrendingUp className="w-8 h-8 text-indigo-600" />
    }
  ]

  const successFactors = [
    {
      factor: "Business-First Approach",
      description: "We start with business problems, not technical solutions",
      benefits: [
        "Solutions address actual business needs",
        "Clear ROI and business value",
        "Stakeholder buy-in and support",
        "Realistic expectations and scope"
      ]
    },
    {
      factor: "Techno-Functional Expertise",
      description: "Unique combination of business strategy and technical execution",
      benefits: [
        "Business requirements properly translated to technical solutions",
        "Technical constraints understood and addressed",
        "Optimal balance between functionality and feasibility",
        "Comprehensive problem-solving approach"
      ]
    },
    {
      factor: "Industry-Specific Knowledge",
      description: "Deep expertise across multiple industries and regulatory environments",
      benefits: [
        "Industry-specific best practices applied",
        "Regulatory compliance ensured",
        "Unique industry challenges addressed",
        "Relevant and practical solutions"
      ]
    },
    {
      factor: "Comprehensive Methodology",
      description: "Proven methodology addressing all common failure points",
      benefits: [
        "All critical aspects addressed",
        "Risk identification and mitigation",
        "Quality and consistency assured",
        "Higher success rates achieved"
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-green-900 to-blue-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-green-600 text-white text-lg px-6 py-3 mb-6">
              <Lightbulb className="w-5 h-5 mr-2" />
              SOLUTIONS FRAMEWORK
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Problem-Solution Framework
            </h1>
            <p className="text-xl text-green-100 mb-8">
              How Adwantix addresses critical ERP implementation challenges
            </p>
            <div className="flex justify-center gap-4">
              <Badge variant="outline" className="border-green-400 text-green-400 text-lg px-4 py-2">
                Problem Analysis
              </Badge>
              <Badge variant="outline" className="border-blue-400 text-blue-400 text-lg px-4 py-2">
                Solution Design
              </Badge>
              <Badge variant="outline" className="border-purple-400 text-purple-400 text-lg px-4 py-2">
                Success Assurance
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Problem-Solution Framework */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-green-900">
                Addressing Critical Implementation Challenges
              </h2>
              <p className="text-lg text-muted-foreground">
                Our systematic approach to solving common ERP implementation problems
              </p>
            </div>

            <div className="space-y-6">
              {problemSolutionFramework.map((item, index) => (
                <Card key={index} className="overflow-hidden">
                  <CardHeader className="bg-red-50 border-b border-red-200">
                    <CardTitle className="text-xl text-red-900 flex items-center gap-2">
                      {item.icon}
                      Problem: {item.problem}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid lg:grid-cols-3 gap-6">
                      <div className="bg-orange-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-orange-800 mb-2 flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4" />
                          Partner Failure
                        </h4>
                        <p className="text-sm text-orange-700">{item.partnerFailure}</p>
                      </div>
                      
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                          <Lightbulb className="w-4 h-4" />
                          Adwantix Solution
                        </h4>
                        <p className="text-sm text-blue-700">{item.adwantixSolution}</p>
                      </div>
                      
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-2 flex items-center gap-2">
                          <CheckCircle className="w-4 h-4" />
                          Outcome
                        </h4>
                        <p className="text-sm text-green-700">{item.outcome}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Solution Highlights */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-blue-900">
                Comprehensive Solution Components
              </h2>
              <p className="text-lg text-muted-foreground">
                The key elements that make our solutions effective
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {solutionHighlights.map((highlight, index) => (
                <Card key={index} className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader className="text-center">
                    <div className="mb-4 flex justify-center">
                      {highlight.icon}
                    </div>
                    <CardTitle className="text-lg">{highlight.title}</CardTitle>
                    <CardDescription>{highlight.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <h4 className="font-semibold text-blue-700 mb-3">Key Activities:</h4>
                    <ul className="space-y-2">
                      {highlight.activities.map((activity, activityIndex) => (
                        <li key={activityIndex} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-blue-600 mt-1 flex-shrink-0" />
                          <span className="text-sm">{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Success Factors */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-purple-900">
                Critical Success Factors
              </h2>
              <p className="text-lg text-muted-foreground">
                The elements that ensure our solutions deliver results
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {successFactors.map((factor, index) => (
                <Card key={index} className="h-full border-l-4 border-l-purple-600">
                  <CardHeader>
                    <CardTitle className="text-xl text-purple-900">
                      {factor.factor}
                    </CardTitle>
                    <CardDescription className="text-lg">
                      {factor.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <h4 className="font-semibold text-purple-700 mb-3">Key Benefits:</h4>
                    <ul className="space-y-2">
                      {factor.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-purple-600 mt-1 flex-shrink-0" />
                          <span className="text-sm">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Implementation Excellence */}
      <section className="py-16 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6 text-green-900">
              Implementation Excellence
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our solutions are built on a foundation of proven methodology and deep expertise
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <Brain className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-blue-900 mb-2">Expertise</h3>
                <p className="text-sm text-muted-foreground">
                  Deep technical and business knowledge
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <Target className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-green-900 mb-2">Focus</h3>
                <p className="text-sm text-muted-foreground">
                  Business outcomes over technical features
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <Shield className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-purple-900 mb-2">Quality</h3>
                <p className="text-sm text-muted-foreground">
                  Comprehensive testing and quality assurance
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-green-600 hover:bg-green-700">
                <Link href="/methodology">
                  Our Methodology
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                <Link href="/contact">
                  Get Started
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
              Ready to Solve Your ERP Challenges?
            </h2>
            <p className="text-xl mb-8 text-blue-200">
              Let us show you how our solutions can ensure your ERP success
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