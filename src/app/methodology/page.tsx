"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  CheckCircle, 
  ArrowRight,
  ClipboardCheck,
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
  BarChart,
  Clock,
  AlertTriangle,
  Lightbulb
} from "lucide-react"

export default function MethodologyPage() {
  const implementationPhases = [
    {
      phase: "Discovery & Analysis",
      icon: <Target className="w-8 h-8 text-blue-600" />,
      description: "Comprehensive business analysis and requirements gathering",
      activities: [
        "Stakeholder interviews and workshops",
        "Business process mapping and documentation",
        "Requirements gathering and analysis",
        "Gap analysis and fit assessment",
        "Business case development and ROI analysis",
        "Risk assessment and mitigation planning"
      ],
      deliverables: [
        "Business requirements document",
        "Current state process maps",
        "Gap analysis report",
        "Project charter and scope",
        "ROI analysis and business case",
        "Risk register and mitigation plan"
      ],
      partnerShortcoming: "Partners often skip thorough analysis and jump to implementation",
      adwantixAdvantage: "Comprehensive analysis ensures we solve the right problems"
    },
    {
      phase: "Business Process Reengineering",
      icon: <BarChart className="w-8 h-8 text-green-600" />,
      description: "Optimize processes before automating them",
      activities: [
        "Current state process analysis",
        "Best practices research and application",
        "Future state process design",
        "Process optimization and standardization",
        "Change impact assessment",
        "Process validation and approval"
      ],
      deliverables: [
        "Future state process designs",
        "Process optimization recommendations",
        "Change impact assessment",
        "Standard operating procedures",
        "Process performance metrics",
        "Stakeholder approval documentation"
      ],
      partnerShortcoming: "Most partners skip BPR and automate existing inefficient processes",
      adwantixAdvantage: "We improve processes before automating them"
    },
    {
      phase: "Solution Design",
      icon: <Brain className="w-8 h-8 text-purple-600" />,
      description: "Technical architecture and solution design",
      activities: [
        "Technical architecture design",
        "System configuration planning",
        "Customization and development planning",
        "Integration design and planning",
        "Data migration strategy",
        "Security and compliance design"
      ],
      deliverables: [
        "Technical architecture document",
        "Solution design document",
        "Configuration specifications",
        "Integration design document",
        "Data migration strategy",
        "Security and compliance plan"
      ],
      partnerShortcoming: "Limited technical expertise leads to poor design decisions",
      adwantixAdvantage: "Deep technical expertise ensures robust and scalable solutions"
    },
    {
      phase: "Implementation & Testing",
      icon: <Settings className="w-8 h-8 text-orange-600" />,
      description: "System configuration, development, and comprehensive testing",
      activities: [
        "System configuration and setup",
        "Custom development and customization",
        "Data migration and cleansing",
        "Integration development",
        "Unit and integration testing",
        "User acceptance testing"
      ],
      deliverables: [
        "Configured system",
        "Custom applications and modules",
        "Migrated and validated data",
        "Working integrations",
        "Test plans and results",
        "User acceptance test results"
      ],
      partnerShortcoming: "Insufficient testing leads to go-live issues and system failures",
      adwantixAdvantage: "Thorough testing ensures smooth deployment"
    },
    {
      phase: "Deployment & Adoption",
      icon: <Users className="w-8 h-8 text-red-600" />,
      description: "Go-live planning, execution, and user adoption",
      activities: [
        "Deployment planning and preparation",
        "User training program delivery",
        "Change management execution",
        "Go-live execution and support",
        "Post-go-live monitoring",
        "User adoption tracking"
      ],
      deliverables: [
        "Deployment plan and schedule",
        "Training materials and documentation",
        "Change management plan",
        "Go-live support plan",
        "Post-go-live monitoring reports",
        "User adoption metrics"
      ],
      partnerShortcoming: "Poor change management leads to low user adoption",
      adwantixAdvantage: "Structured approach ensures high user adoption"
    },
    {
      phase: "Optimization & Support",
      icon: <TrendingUp className="w-8 h-8 text-indigo-600" />,
      description: "Continuous improvement and ongoing support",
      activities: [
        "Post-implementation review",
        "Performance monitoring and optimization",
        "User feedback collection and analysis",
        "System enhancements and improvements",
        "Ongoing support and maintenance",
        "Continuous improvement planning"
      ],
      deliverables: [
        "Post-implementation review report",
        "Performance optimization recommendations",
        "User feedback analysis",
        "Enhancement roadmap",
        "Support plan and SLA",
        "Continuous improvement plan"
      ],
      partnerShortcoming: "Limited post-implementation support and optimization",
      adwantixAdvantage: "Dedicated support ensures long-term success"
    }
  ]

  const keyPrinciples = [
    {
      title: "Business-First Approach",
      description: "We start with business problems, not technical solutions",
      icon: <Target className="w-6 h-6 text-blue-600" />,
      application: "Applied in every phase from discovery through optimization"
    },
    {
      title: "Stakeholder Engagement",
      description: "Continuous involvement of key stakeholders throughout the project",
      icon: <Users className="w-6 h-6 text-green-600" />,
      application: "Regular workshops, reviews, and feedback sessions"
    },
    {
      title: "Risk Management",
      description: "Proactive identification and mitigation of project risks",
      icon: <Shield className="w-6 h-6 text-purple-600" />,
      application: "Risk assessment at each phase with mitigation strategies"
    },
    {
      title: "Quality Assurance",
      description: "Comprehensive testing and quality control processes",
      icon: <ClipboardCheck className="w-6 h-6 text-orange-600" />,
      application: "Testing integrated throughout the implementation lifecycle"
    },
    {
      title: "Change Management",
      description: "Structured approach to managing organizational change",
      icon: <Brain className="w-6 h-6 text-red-600" />,
      application: "Change activities integrated into every project phase"
    },
    {
      title: "Continuous Improvement",
      description: "Ongoing optimization and enhancement of the solution",
      icon: <TrendingUp className="w-6 h-6 text-indigo-600" />,
      application: "Post-implementation review and continuous improvement planning"
    }
  ]

  const successFactors = [
    {
      factor: "Senior-Led Delivery",
      description: "Experienced leadership throughout the implementation",
      benefit: "Expert decision-making and guidance",
      impact: "Higher quality solutions and better outcomes"
    },
    {
      factor: "Comprehensive Planning",
      description: "Detailed planning at each phase of the project",
      benefit: "Clear direction and controlled execution",
      impact: "Reduced risks and fewer surprises"
    },
    {
      factor: "Stakeholder Alignment",
      description: "Ensuring all stakeholders are aligned and engaged",
      benefit: "Smoother implementation and better adoption",
      impact: "Higher user satisfaction and success rates"
    },
    {
      factor: "Quality Focus",
      description: "Emphasis on quality throughout the implementation",
      benefit: "Reliable and robust solutions",
      impact: "Fewer issues and better system performance"
    },
    {
      factor: "Adaptive Approach",
      description: "Flexibility to adapt to changing requirements",
      benefit: "Solutions that meet evolving business needs",
      impact: "Long-term system relevance and value"
    },
    {
      factor: "Knowledge Transfer",
      description: "Comprehensive training and documentation",
      benefit: "Empowered users and self-sufficiency",
      impact: "Reduced dependency and lower support costs"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-purple-900 to-blue-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-purple-600 text-white text-lg px-6 py-3 mb-6">
              <ClipboardCheck className="w-5 h-5 mr-2" />
              IMPLEMENTATION METHODOLOGY
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Implementation Excellence Framework
            </h1>
            <p className="text-xl text-purple-100 mb-8">
              Our comprehensive approach to ERP implementation success
            </p>
            <div className="flex justify-center gap-4">
              <Badge variant="outline" className="border-purple-400 text-purple-400 text-lg px-4 py-2">
                Proven Process
              </Badge>
              <Badge variant="outline" className="border-blue-400 text-blue-400 text-lg px-4 py-2">
                Risk Mitigation
              </Badge>
              <Badge variant="outline" className="border-green-400 text-green-400 text-lg px-4 py-2">
                Quality Assurance
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Key Principles */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-purple-900">
                Key Methodology Principles
              </h2>
              <p className="text-lg text-muted-foreground">
                The foundation of our implementation approach
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {keyPrinciples.map((principle, index) => (
                <Card key={index} className="h-full text-center">
                  <CardContent className="p-6">
                    <div className="mb-4 flex justify-center">
                      {principle.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-purple-900 mb-2">
                      {principle.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {principle.description}
                    </p>
                    <div className="bg-purple-50 p-3 rounded-lg border border-purple-200">
                      <div className="text-xs font-semibold text-purple-900">
                        APPLICATION:
                      </div>
                      <div className="text-xs text-purple-700 mt-1">
                        {principle.application}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Implementation Phases */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-blue-900">
                Six-Phase Implementation Methodology
              </h2>
              <p className="text-lg text-muted-foreground">
                Our structured approach to ensure implementation success
              </p>
            </div>

            <div className="space-y-8">
              {implementationPhases.map((phase, index) => (
                <Card key={index} className="overflow-hidden">
                  <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                    <CardTitle className="text-xl flex items-center gap-2">
                      {phase.icon}
                      Phase {index + 1}: {phase.phase}
                    </CardTitle>
                    <CardDescription className="text-blue-100">
                      {phase.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid lg:grid-cols-3 gap-6">
                      <div>
                        <h4 className="font-semibold text-blue-700 mb-3">Key Activities:</h4>
                        <ul className="space-y-2">
                          {phase.activities.map((activity, activityIndex) => (
                            <li key={activityIndex} className="flex items-start gap-2">
                              <CheckCircle className="w-4 h-4 text-blue-600 mt-1 flex-shrink-0" />
                              <span className="text-sm">{activity}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-green-700 mb-3">Deliverables:</h4>
                        <ul className="space-y-2">
                          {phase.deliverables.map((deliverable, deliverableIndex) => (
                            <li key={deliverableIndex} className="flex items-start gap-2">
                              <FileText className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                              <span className="text-sm">{deliverable}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-red-700 mb-2">Partner Shortcoming:</h4>
                          <div className="bg-red-50 p-3 rounded-lg border border-red-200">
                            <p className="text-sm text-red-700">
                              {phase.partnerShortcoming}
                            </p>
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold text-purple-700 mb-2">Our Advantage:</h4>
                          <div className="bg-purple-50 p-3 rounded-lg border border-purple-200">
                            <p className="text-sm text-purple-700">
                              {phase.adwantixAdvantage}
                            </p>
                          </div>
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

      {/* Success Factors */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-green-900">
                Critical Success Factors
              </h2>
              <p className="text-lg text-muted-foreground">
                Elements that ensure implementation success
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {successFactors.map((factor, index) => (
                <Card key={index} className="h-full border-l-4 border-l-green-600">
                  <CardHeader>
                    <CardTitle className="text-lg text-green-900">
                      {factor.factor}
                    </CardTitle>
                    <CardDescription>
                      {factor.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                        <div className="text-xs font-semibold text-blue-900 mb-1">
                          BENEFIT:
                        </div>
                        <div className="text-xs text-blue-700">
                          {factor.benefit}
                        </div>
                      </div>
                      <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                        <div className="text-xs font-semibold text-green-900 mb-1">
                          IMPACT:
                        </div>
                        <div className="text-xs text-green-700">
                          {factor.impact}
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

      {/* Methodology Benefits */}
      <section className="py-16 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6 text-green-900">
              Why Our Methodology Works
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              The benefits of our structured implementation approach
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <Clock className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-blue-900 mb-2">On-Time</h3>
                <p className="text-sm text-muted-foreground">
                  Structured planning ensures timely delivery
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <Shield className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-green-900 mb-2">On-Budget</h3>
                <p className="text-sm text-muted-foreground">
                  Comprehensive scope management controls costs
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <CheckCircle className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-purple-900 mb-2">Quality</h3>
                <p className="text-sm text-muted-foreground">
                  Rigorous testing ensures high-quality solutions
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <Users className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-orange-900 mb-2">Adoption</h3>
                <p className="text-sm text-muted-foreground">
                  Change management ensures user acceptance
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-green-600 hover:bg-green-700">
                <Link href="/contact">
                  Get Started
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                <Link href="/solutions">
                  Our Solutions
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
              Ready for Implementation Excellence?
            </h2>
            <p className="text-xl mb-8 text-blue-200">
              Let our proven methodology ensure your ERP success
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