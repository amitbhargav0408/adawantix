"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  XCircle, 
  AlertTriangle, 
  ArrowRight,
  BarChart,
  Settings,
  Users,
  FileText,
  Database,
  MessageSquare,
  TrendingDown,
  Clock,
  DollarSign
} from "lucide-react"

export default function ERPCrisisPage() {
  const failureCauses = [
    {
      category: "Strategic Failures",
      icon: <BarChart className="w-6 h-6 text-red-600" />,
      causes: [
        {
          title: "Poorly Defined System Requirements",
          description: "Companies lack clear understanding of what they actually need from the ERP system",
          impact: "Leads to scope creep, budget overruns, and systems that don't address real business needs",
          warning: "Most common cause of implementation failure"
        },
        {
          title: "Unrealistic Expectations",
          description: "ERP systems are seen as silver bullets that will solve all business problems automatically",
          impact: "Disappointment when the system requires significant business process changes and user adaptation",
          warning: "Sets projects up for failure from the start"
        },
        {
          title: "Lack of Executive Buy-in",
          description: "Senior management doesn't fully commit to the implementation process",
          impact: "Insufficient resources, poor decision-making, and lack of organizational change management",
          warning: "Critical success factor often overlooked"
        }
      ]
    },
    {
      category: "Process Failures",
      icon: <Settings className="w-6 h-6 text-orange-600" />,
      causes: [
        {
          title: "Inadequate Business Process Reengineering",
          description: "Companies try to automate broken processes instead of improving them first",
          impact: "Perpetuates inefficiencies and misses opportunities for real business improvement",
          warning: "Automating garbage still gives you garbage"
        },
        {
          title: "Poor Data Quality and Migration",
          description: "Insufficient attention to data cleansing and migration planning",
          impact: "Garbage in, garbage out - the ERP system fails because of poor underlying data",
          warning: "Data issues often discovered too late"
        },
        {
          title: "Inadequate Testing",
          description: "Insufficient testing of business processes, integrations, and edge cases",
          impact: "System failures during go-live, business disruption, and loss of user confidence",
          warning: "Testing is often rushed or inadequate"
        }
      ]
    },
    {
      category: "People Failures",
      icon: <Users className="w-6 h-6 text-yellow-600" />,
      causes: [
        {
          title: "Poor Change Management",
          description: "Failure to address the human side of ERP implementation",
          impact: "User resistance, poor adoption, and failure to realize expected benefits",
          warning: "Technology is easy, people are hard"
        },
        {
          title: "Insufficient Training",
          description: "Inadequate or ineffective user training programs",
          impact: "Users cannot effectively use the system, leading to workarounds and inefficiencies",
          warning: "Training is often an afterthought"
        },
        {
          title: "Lack of Cross-Functional Communication",
          description: "Poor communication between IT, business units, and implementation partners",
          impact: "Misaligned expectations, conflicting priorities, and implementation delays",
          warning: "Silos destroy ERP projects"
        }
      ]
    }
  ]

  const failureConsequences = [
    {
      icon: <DollarSign className="w-8 h-8 text-red-600" />,
      title: "Financial Loss",
      description: "Budget overruns, wasted investment, and lost business opportunities"
    },
    {
      icon: <Clock className="w-8 h-8 text-orange-600" />,
      title: "Time Delays",
      description: "Extended implementation timelines and delayed business benefits"
    },
    {
      icon: <TrendingDown className="w-8 h-8 text-yellow-600" />,
      title: "Business Disruption",
      description: "Operational chaos and lost productivity during and after implementation"
    },
    {
      icon: <XCircle className="w-8 h-8 text-red-600" />,
      title: "Project Abandonment",
      description: "Complete failure and need to start over with new systems and partners"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-red-900 to-orange-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="bg-red-600 text-white text-lg px-6 py-3 mb-6">
              <AlertTriangle className="w-5 h-5 mr-2" />
              CRISIS ANALYSIS
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Why ERP Implementations Fail
            </h1>
            <p className="text-xl text-red-100 mb-8">
              A deep dive into the root causes of ERP implementation failures and their devastating consequences
            </p>
            <div className="flex justify-center gap-4">
              <Badge variant="outline" className="border-red-400 text-red-400 text-lg px-4 py-2">
                67% Failure Rate
              </Badge>
              <Badge variant="outline" className="border-orange-400 text-orange-400 text-lg px-4 py-2">
                Billions Lost
              </Badge>
              <Badge variant="outline" className="border-yellow-400 text-yellow-400 text-lg px-4 py-2">
                Careers Damaged
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Failure Consequences */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-red-900">
                The Devastating Consequences
              </h2>
              <p className="text-lg text-muted-foreground">
                What happens when ERP implementations fail
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {failureConsequences.map((consequence, index) => (
                <Card key={index} className="text-center border-l-4 border-l-red-600">
                  <CardContent className="p-6">
                    <div className="mb-4 flex justify-center">
                      {consequence.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-red-900 mb-2">
                      {consequence.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {consequence.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Root Causes Analysis */}
      <section className="py-16 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-orange-900">
                Root Cause Analysis
              </h2>
              <p className="text-lg text-muted-foreground">
                Understanding the fundamental reasons behind ERP implementation failures
              </p>
            </div>

            <div className="space-y-12">
              {failureCauses.map((category, index) => (
                <div key={index}>
                  <div className="flex items-center gap-3 mb-6">
                    {category.icon}
                    <h3 className="text-2xl font-bold text-orange-900">
                      {category.category}
                    </h3>
                  </div>
                  
                  <div className="grid md:grid-cols-3 gap-6">
                    {category.causes.map((cause, causeIndex) => (
                      <Card key={causeIndex} className="border-l-4 border-l-orange-600 hover:shadow-lg transition-shadow">
                        <CardHeader>
                          <CardTitle className="text-lg text-orange-900">
                            {cause.title}
                          </CardTitle>
                          <Badge variant="destructive" className="w-fit">
                            {cause.warning}
                          </Badge>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground mb-4">
                            {cause.description}
                          </p>
                          <div className="bg-red-50 p-3 rounded-lg border border-red-200">
                            <div className="text-xs font-semibold text-red-900 mb-1">
                              IMPACT:
                            </div>
                            <div className="text-xs text-red-700">
                              {cause.impact}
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

      {/* The Reality Check */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-slate-900">
                The Hard Truth About ERP Implementation
              </h2>
              <p className="text-lg text-muted-foreground">
                Statistics that every business leader should know
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card className="border-l-4 border-l-red-600">
                <CardHeader>
                  <CardTitle className="text-red-900">Industry Reality</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-red-50 rounded">
                    <span>Failure Rate</span>
                    <span className="font-bold text-red-600">67%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-orange-50 rounded">
                    <span>Budget Overruns</span>
                    <span className="font-bold text-orange-600">45%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-yellow-50 rounded">
                    <span>Time Delays</span>
                    <span className="font-bold text-yellow-600">58%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-red-50 rounded">
                    <span>User Adoption Issues</span>
                    <span className="font-bold text-red-600">40%</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-green-600">
                <CardHeader>
                  <CardTitle className="text-green-900">Why It Matters</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <DollarSign className="w-5 h-5 text-red-600 mt-1" />
                      <div>
                        <div className="font-semibold">Financial Impact</div>
                        <div className="text-sm text-muted-foreground">
                          Millions wasted on failed implementations and lost opportunities
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-orange-600 mt-1" />
                      <div>
                        <div className="font-semibold">Time Cost</div>
                        <div className="text-sm text-muted-foreground">
                          Years lost on failed projects and recovery efforts
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <TrendingDown className="w-5 h-5 text-yellow-600 mt-1" />
                      <div>
                        <div className="font-semibold">Business Impact</div>
                        <div className="text-sm text-muted-foreground">
                          Operational chaos and competitive disadvantage
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
              <h3 className="text-2xl font-bold text-red-900 mb-4">
                Don't Let This Happen to You
              </h3>
              <p className="text-lg text-red-700 mb-6">
                Understanding these failure points is the first step toward ensuring your ERP success
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="bg-green-600 hover:bg-green-700">
                  <Link href="/our-advantage">
                    See Our Solution
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-red-600 text-red-600 hover:bg-red-50">
                  <Link href="/partner-problems">
                    Partner Problems
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-slate-900 to-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">
              Ready to Avoid the ERP Crisis?
            </h2>
            <p className="text-xl mb-8 text-blue-200">
              Let us show you how to ensure your ERP implementation succeeds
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