"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  CheckCircle, 
  ArrowRight,
  Building2,
  Shield,
  Users,
  Cog,
  BarChart,
  Zap,
  Award,
  TrendingUp,
  Factory,
  Pill,
  Shirt,
  Utensils,
  Car,
  Dna,
  Briefcase,
  Lightbulb,
  Target,
  Star,
  Clock,
  DollarSign,
  CheckSquare,
  AlertTriangle,
  XCircle
} from "lucide-react"

export default function IndustriesPage() {
  const industries = [
    {
      name: "Steel Manufacturing",
      icon: <Factory className="w-8 h-8 text-gray-700" />,
      description: "Comprehensive ERP solutions for steel production and distribution",
      challenges: [
        "Complex batch tracking and traceability",
        "Vendor management and raw material procurement",
        "Quality control and metallurgical testing",
        "Inventory reconciliation and material visibility"
      ],
      solutions: [
        "Batch-controlled manufacturing workflows",
        "Integrated vendor management system",
        "QC module with testing workflows",
        "Real-time inventory tracking and reporting"
      ],
      results: [
        "Reduced reconciliation errors",
        "Improved material visibility",
        "Streamlined procurement processes",
        "Enhanced quality control"
      ],
      compliance: "Industry standards and safety regulations"
    },
    {
      name: "Pharmaceutical & Biotech",
      icon: <Pill className="w-8 h-8 text-green-600" />,
      description: "GMP-compliant ERP solutions for pharmaceutical and gene therapy",
      challenges: [
        "Strict regulatory compliance (FDA, GMP)",
        "Batch-controlled manufacturing processes",
        "Vein-to-vein tracking requirements",
        "Clinical trial batch workflows"
      ],
      solutions: [
        "GMP-compliant manufacturing workflows",
        "Comprehensive audit trail system",
        "Clinical trial management integration",
        "Quality assurance and control systems"
      ],
      results: [
        "Full regulatory compliance",
        "Complete vein-to-vein tracking",
        "Streamlined clinical operations",
        "Improved transparency and traceability"
      ],
      compliance: "FDA, GMP, and industry-specific regulations"
    },
    {
      name: "Textile Manufacturing",
      icon: <Shirt className="w-8 h-8 text-blue-600" />,
      description: "End-to-end ERP solutions for textile production and management",
      challenges: [
        "Multi-level BOM management",
        "Subcontracting and job work tracking",
        "Complex production planning",
        "Quality control at multiple stages"
      ],
      solutions: [
        "Multi-level BOM management system",
        "Subcontracting and job work modules",
        "Advanced production planning",
        "Integrated quality control processes"
      ],
      results: [
        "Increased subcontractor accountability",
        "Streamlined production processes",
        "Improved quality control",
        "Better production planning"
      ],
      compliance: "Industry quality standards and regulations"
    },
    {
      name: "Food & Beverage",
      icon: <Utensils className="w-8 h-8 text-orange-600" />,
      description: "Comprehensive ERP for food production and beverage manufacturing",
      challenges: [
        "Recipe BOM management",
        "Expiry and shelf-life tracking",
        "FSSAI compliance requirements",
        "Quality control and testing"
      ],
      solutions: [
        "Recipe management with BOM",
        "Expiry tracking and alerts",
        "Compliance management system",
        "Integrated QC workflows"
      ],
      results: [
        "Reduced wastage and spoilage",
        "Improved inventory management",
        "Regulatory compliance ensured",
        "Enhanced quality control"
      ],
      compliance: "FSSAI, HACCP, and food safety regulations"
    },
    {
      name: "Engineering & Automobile",
      icon: <Car className="w-8 h-8 text-red-600" />,
      description: "Advanced ERP solutions for engineering and automotive industries",
      challenges: [
        "Engineer-to-Order manufacturing",
        "Warranty management and tracking",
        "Complex BOM and configuration",
        "After-sales service management"
      ],
      solutions: [
        "ETO manufacturing workflows",
        "Warranty management system",
        "Product configuration management",
        "Service and maintenance modules"
      ],
      results: [
        "Shorter lead times",
        "Improved after-sales service",
        "Better configuration management",
        "Enhanced warranty tracking"
      ],
      compliance: "Industry standards and quality regulations"
    },
    {
      name: "Gene Therapy & Biotech",
      icon: <Dna className="w-8 h-8 text-purple-600" />,
      description: "Specialized ERP for gene therapy and advanced biotechnology",
      challenges: [
        "Clinical trial batch management",
        "Strict regulatory compliance",
        "Finance + Lab + Manufacturing integration",
        "Complex research workflows"
      ],
      solutions: [
        "Clinical trial management system",
        "Compliance management workflows",
        "Integrated lab and manufacturing",
        "Research management modules"
      ],
      results: [
        "Achieved regulatory compliance",
        "Improved clinical operations",
        "Enhanced transparency",
        "Streamlined research workflows"
      ],
      compliance: "FDA, GMP, and clinical trial regulations"
    },
    {
      name: "Project-Based Services",
      icon: <Briefcase className="w-8 h-8 text-indigo-600" />,
      description: "Comprehensive ERP for project-based service organizations",
      challenges: [
        "Project costing and budgeting",
        "Milestone billing and revenue recognition",
        "Resource management and allocation",
        "Timesheet and expense management"
      ],
      solutions: [
        "Project management and costing",
        "Milestone billing system",
        "Resource planning modules",
        "Integrated timesheet and expense"
      ],
      results: [
        "Better resource utilization",
        "Improved profitability tracking",
        "Streamlined project management",
        "Enhanced financial control"
      ],
      compliance: "Industry accounting and project management standards"
    }
  ]

  const industryCapabilities = [
    {
      title: "Industry-Specific Expertise",
      description: "Deep domain knowledge across multiple industries",
      icon: <Target className="w-6 h-6 text-blue-600" />,
      points: [
        "7+ industries of specialized knowledge",
        "Industry-specific best practices",
        "Regulatory compliance expertise",
        "Domain-specific workflows"
      ]
    },
    {
      title: "Regulatory Compliance",
      description: "Comprehensive compliance management for regulated industries",
      icon: <Shield className="w-6 h-6 text-green-600" />,
      points: [
        "FDA, GMP, FSSAI compliance",
        "Audit trail and documentation",
        "Quality management systems",
        "Regulatory reporting"
      ]
    },
    {
      title: "Manufacturing Excellence",
      description: "Advanced manufacturing and production management",
      icon: <Cog className="w-6 h-6 text-purple-600" />,
      points: [
        "Batch and lot tracking",
        "Quality control workflows",
        "Production planning",
        "Shop floor management"
      ]
    },
    {
      title: "Supply Chain Integration",
      description: "End-to-end supply chain management and integration",
      icon: <BarChart className="w-6 h-6 text-orange-600" />,
      points: [
        "Vendor management",
        "Inventory optimization",
        "Logistics and distribution",
        "Demand planning"
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-indigo-900 to-blue-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-indigo-600 text-white text-lg px-6 py-3 mb-6">
              <Building2 className="w-5 h-5 mr-2" />
              INDUSTRY EXPERTISE
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Industry-Specific Solutions
            </h1>
            <p className="text-xl text-indigo-100 mb-8">
              Deep domain expertise across 7+ industries with specialized ERP solutions
            </p>
            <div className="flex justify-center gap-4">
              <Badge variant="outline" className="border-indigo-400 text-indigo-400 text-lg px-4 py-2">
                Manufacturing
              </Badge>
              <Badge variant="outline" className="border-green-400 text-green-400 text-lg px-4 py-2">
                Pharmaceutical
              </Badge>
              <Badge variant="outline" className="border-blue-400 text-blue-400 text-lg px-4 py-2">
                Services
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Capabilities */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-indigo-900">
                Our Industry Capabilities
              </h2>
              <p className="text-lg text-muted-foreground">
                Comprehensive expertise across multiple industries
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {industryCapabilities.map((capability, index) => (
                <Card key={index} className="h-full text-center">
                  <CardContent className="p-6">
                    <div className="mb-4 flex justify-center">
                      {capability.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-indigo-900 mb-2">
                      {capability.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {capability.description}
                    </p>
                    <ul className="space-y-1">
                      {capability.points.map((point, pointIndex) => (
                        <li key={pointIndex} className="text-xs text-muted-foreground">
                          • {point}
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

      {/* Industry Details */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-blue-900">
                Industry-Specific Solutions
              </h2>
              <p className="text-lg text-muted-foreground">
                Tailored ERP solutions for each industry's unique challenges
              </p>
            </div>

            <div className="space-y-8">
              {industries.map((industry, index) => (
                <Card key={index} className="overflow-hidden">
                  <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                    <CardTitle className="text-xl flex items-center gap-2">
                      {industry.icon}
                      {industry.name}
                    </CardTitle>
                    <CardDescription className="text-blue-100">
                      {industry.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid lg:grid-cols-4 gap-6">
                      <div>
                        <h4 className="font-semibold text-red-700 mb-3 flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4" />
                          Challenges
                        </h4>
                        <ul className="space-y-2">
                          {industry.challenges.map((challenge, challengeIndex) => (
                            <li key={challengeIndex} className="flex items-start gap-2">
                              <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0" />
                              <span className="text-sm">{challenge}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-blue-700 mb-3 flex items-center gap-2">
                          <Lightbulb className="w-4 h-4" />
                          Solutions
                        </h4>
                        <ul className="space-y-2">
                          {industry.solutions.map((solution, solutionIndex) => (
                            <li key={solutionIndex} className="flex items-start gap-2">
                              <CheckCircle className="w-4 h-4 text-blue-600 mt-1 flex-shrink-0" />
                              <span className="text-sm">{solution}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-green-700 mb-3 flex items-center gap-2">
                          <TrendingUp className="w-4 h-4" />
                          Results
                        </h4>
                        <ul className="space-y-2">
                          {industry.results.map((result, resultIndex) => (
                            <li key={resultIndex} className="flex items-start gap-2">
                              <Star className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                              <span className="text-sm">{result}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-purple-700 mb-3 flex items-center gap-2">
                          <Shield className="w-4 h-4" />
                          Compliance
                        </h4>
                        <div className="bg-purple-50 p-3 rounded-lg border border-purple-200">
                          <p className="text-sm text-purple-700">
                            {industry.compliance}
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

      {/* Why Industry Expertise Matters */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-green-900">
                Why Industry Expertise Matters
              </h2>
              <p className="text-lg text-muted-foreground">
                The difference between generic and industry-specific ERP implementations
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card className="border-l-4 border-l-red-600">
                <CardHeader>
                  <CardTitle className="text-lg text-red-900">Generic Implementation</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-red-600 mt-1 flex-shrink-0" />
                      <span className="text-sm">One-size-fits-all approach</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-red-600 mt-1 flex-shrink-0" />
                      <span className="text-sm">Limited industry knowledge</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-red-600 mt-1 flex-shrink-0" />
                      <span className="text-sm">Generic workflows and processes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-red-600 mt-1 flex-shrink-0" />
                      <span className="text-sm">Limited compliance understanding</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-red-600 mt-1 flex-shrink-0" />
                      <span className="text-sm">Minimal business improvement</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-green-600">
                <CardHeader>
                  <CardTitle className="text-lg text-green-900">Industry-Specific Implementation</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                      <span className="text-sm">Tailored to industry requirements</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                      <span className="text-sm">Deep domain expertise</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                      <span className="text-sm">Industry-specific workflows</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                      <span className="text-sm">Comprehensive compliance</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                      <span className="text-sm">Significant business improvement</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
              <h3 className="text-2xl font-bold text-green-900 mb-4">
                The Adwantix Industry Advantage
              </h3>
              <p className="text-lg text-green-700 mb-6">
                With 7+ industries of deep expertise, we deliver solutions that address your specific challenges and drive real business value
              </p>
              <div className="flex justify-center gap-4 mb-6">
                <Badge className="bg-green-600 text-white">7+ Industries</Badge>
                <Badge className="bg-blue-600 text-white">Deep Expertise</Badge>
                <Badge className="bg-purple-600 text-white">Proven Results</Badge>
              </div>
              <Button asChild size="lg" className="bg-green-600 hover:bg-green-700">
                <Link href="/contact">
                  Explore Your Industry Solution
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
              Ready for Industry-Specific ERP Excellence?
            </h2>
            <p className="text-xl mb-8 text-blue-200">
              Let us show you how our industry expertise can transform your business
            </p>
            <Button asChild size="lg" className="bg-white text-blue-900 hover:bg-gray-100">
              <Link href="/contact">
                Schedule Industry Assessment
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}