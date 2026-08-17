import Link from "next/link";
import {
  LayoutDashboard,
  Puzzle,
  CreditCard,
  Plug,
  BookOpen,
  Compass,
  HelpCircle,
  Headphones,
  Building2,
  Phone,
  Briefcase,
  Handshake,
  Shield,
  FileText,
  Cookie,
  Twitter,
  Linkedin,
  Github,
  Mail,
} from "lucide-react";

const footerLinks = {
  product: [
    { label: "Features", href: "/features", icon: Puzzle },
    { label: "Solutions", href: "/solutions", icon: LayoutDashboard },
    { label: "Pricing", href: "/pricing", icon: CreditCard },
    { label: "Integrations", href: "/#integrations", icon: Plug },
  ],
  resources: [
    { label: "Blog", href: "/resources", icon: BookOpen },
    { label: "Guides", href: "/resources#guides", icon: Compass },
    { label: "FAQ", href: "/#faq", icon: HelpCircle },
    { label: "Help Center", href: "/contact", icon: Headphones },
  ],
  company: [
    { label: "About", href: "/about", icon: Building2 },
    { label: "Contact", href: "/contact", icon: Phone },
    { label: "Careers", href: "/about#careers", icon: Briefcase },
    { label: "Partners", href: "/about#partners", icon: Handshake },
  ],
  legal: [
    { label: "Privacy", href: "/privacy", icon: Shield },
    { label: "Terms", href: "/terms", icon: FileText },
    { label: "Cookies", href: "/privacy#cookies", icon: Cookie },
  ],
};

const socialLinks = [
  { label: "Twitter", href: "#", icon: Twitter },
  { label: "LinkedIn", href: "#", icon: Linkedin },
  { label: "GitHub", href: "#", icon: Github },
  { label: "Email", href: "mailto:hello@nexora.com", icon: Mail },
];

export function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* CTA Banner */}
        <div className="py-12 border-b border-slate-200">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-slate-900">Ready to get started?</h3>
              <p className="text-slate-500 mt-1">Join thousands of teams already using Nexora.</p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center px-6 py-2.5 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors shadow-sm shadow-primary/25"
              >
                Start Free Trial
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Contact Sales
              </Link>
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="py-12 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-4 lg:mb-0">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-white font-bold text-sm">N</span>
              </div>
              <span className="text-lg font-bold text-slate-900">Nexora</span>
            </Link>
            <p className="mt-3 text-sm text-slate-500 max-w-[240px] leading-relaxed">
              The all-in-one platform for modern businesses to work smarter and grow faster.
            </p>
            <div className="flex items-center gap-3 mt-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-4">
              Product
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-500 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-4">
              Resources
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-500 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-500 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-4">
              Legal
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-500 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-400">
            © 2026 Nexora. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-sm text-slate-400 hover:text-slate-600 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-sm text-slate-400 hover:text-slate-600 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}