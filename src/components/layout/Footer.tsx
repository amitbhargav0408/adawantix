import Link from "next/link"
import { Crown, Brain, Target, Shield, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  const footerLinks = [
    {
      title: "Services",
      links: [
        { name: "ERP Implementation", href: "/methodology" },
        { name: "Business Process Reengineering", href: "/our-advantage" },
        { name: "Custom Development", href: "/our-advantage" },
        { name: "Integration Services", href: "/our-advantage" }
      ]
    },
    {
      title: "Industries",
      links: [
        { name: "Manufacturing", href: "/industries" },
        { name: "Pharmaceutical", href: "/industries" },
        { name: "Steel", href: "/industries" },
        { name: "Project Services", href: "/industries" }
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "/our-advantage" },
        { name: "Our Approach", href: "/methodology" },
        { name: "Why Choose Us", href: "/solutions" },
        { name: "Contact", href: "/contact" }
      ]
    },
    {
      title: "Resources",
      links: [
        { name: "ERP Crisis Guide", href: "/erp-crisis" },
        { name: "Partner Problems", href: "/partner-problems" },
        { name: "Implementation Framework", href: "/methodology" },
        { name: "Free Assessment", href: "/contact" }
      ]
    }
  ]

  return (
    <footer className="bg-slate-900 text-white">
      {/* Main Footer Content */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <div className="flex items-center space-x-2 mb-4">
                <Crown className="w-8 h-8 text-yellow-400" />
                <span className="text-2xl font-bold">Adwantix</span>
              </div>
              <p className="text-slate-300 mb-6">
                Techno-Functional ERP Experts Who Ensure Implementation Success
              </p>
              <div className="flex space-x-4">
                <div className="bg-blue-600 text-white px-3 py-1 rounded text-sm">
                  ERPNext Certified
                </div>
                <div className="bg-green-600 text-white px-3 py-1 rounded text-sm">
                  7+ Years Experience
                </div>
              </div>
            </div>

            {/* Footer Links */}
            {footerLinks.map((section, index) => (
              <div key={index}>
                <h3 className="text-lg font-semibold mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link 
                        href={link.href}
                        className="text-slate-300 hover:text-white transition-colors text-sm"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact & CTA Section */}
      <div className="border-t border-slate-800 py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">Ready to Ensure Your ERP Success?</h3>
              <p className="text-slate-300 mb-6">
                Don't let your ERP implementation become another failure statistic. 
                Schedule your free assessment today.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center space-x-2 text-slate-300">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">info@adwantix.com</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-300">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">+1 (555) 123-4567</span>
                </div>
              </div>
            </div>
            <div className="text-center lg:text-right">
              <Link
                href="/contact"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Schedule Free Assessment
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-sm mb-4 md:mb-0">
              © 2024 Adwantix. Where ERP implementation success is guaranteed.
            </p>
            <div className="flex space-x-6 text-sm text-slate-400">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="/contact" className="hover:text-white transition-colors">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}