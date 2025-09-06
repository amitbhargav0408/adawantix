"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, X, ChevronDown, Crown, Brain, Target, Shield, Users, BarChart, Lightbulb } from "lucide-react"

const navigationItems = [
  {
    title: "Home",
    href: "/",
    icon: <Crown className="w-4 h-4" />
  },
  {
    title: "ERP Crisis",
    href: "/erp-crisis",
    icon: <BarChart className="w-4 h-4" />,
    description: "Why ERP implementations fail"
  },
  {
    title: "Partner Problems",
    href: "/partner-problems",
    icon: <Users className="w-4 h-4" />,
    description: "ERPNext partner weaknesses"
  },
  {
    title: "Our Advantage",
    href: "/our-advantage",
    icon: <Brain className="w-4 h-4" />,
    description: "Adwantix unique strengths"
  },
  {
    title: "Solutions",
    href: "/solutions",
    icon: <Target className="w-4 h-4" />,
    description: "Problem-solution framework"
  },
  {
    title: "Methodology",
    href: "/methodology",
    icon: <Shield className="w-4 h-4" />,
    description: "Implementation excellence"
  },
  {
    title: "Industries",
    href: "/industries",
    icon: <Lightbulb className="w-4 h-4" />,
    description: "Industry-specific expertise"
  },
  {
    title: "Contact",
    href: "/contact",
    icon: <Users className="w-4 h-4" />,
    description: "Get in touch"
  }
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Crown className="w-8 h-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">Adwantix</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
                  pathname === item.href
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                }`}
              >
                {item.icon}
                {item.title}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button asChild size="sm" className="bg-blue-600 hover:bg-blue-700">
              <Link href="/contact">Free Assessment</Link>
            </Button>
          </div>

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="sm">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col space-y-4 mt-8">
                {navigationItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                      pathname === item.href
                        ? "bg-blue-100 text-blue-700"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    {item.icon}
                    <div>
                      <div className="font-medium">{item.title}</div>
                      <div className="text-xs text-gray-500">{item.description}</div>
                    </div>
                  </Link>
                ))}
                <Button asChild className="mt-4 w-full bg-blue-600 hover:bg-blue-700">
                  <Link href="/contact" onClick={() => setIsOpen(false)}>
                    Free Assessment
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}