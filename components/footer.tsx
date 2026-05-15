import Link from 'next/link'
import { Logo } from './logo'
import { Phone, MapPin, Clock } from 'lucide-react'

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
]

const services = [
  'Premium Spirits',
  'Fine Wines',
  'Wholesale',
  'Distribution',
  'Tasting Events',
]

export function Footer() {
  return (
    <footer className="bg-card border-t border-primary/15">
      <div className="max-w-[1300px] mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <Logo className="w-10 h-10" />
              <span className="text-primary text-xl font-bold tracking-[4px]">FROST</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Experience luxury in every bottle. Premium spirits and fine wines crafted for
              distinction and elegance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-primary text-xs tracking-[3px] font-semibold mb-6">QUICK LINKS</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground text-sm hover:text-primary transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-primary text-xs tracking-[3px] font-semibold mb-6">SERVICES</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-muted-foreground text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-primary text-xs tracking-[3px] font-semibold mb-6">CONTACT</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                <span className="text-muted-foreground text-sm">08056312952</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                <span className="text-muted-foreground text-sm leading-relaxed">
                  Call park plaza, Trade Fair Complex, Lagos 100242, Lagos
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                <div className="text-muted-foreground text-sm">
                  <p>Mon - Fri: 8:00 AM - 5:00 PM</p>
                  <p>Sat - Sun: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary/10">
        <div className="max-w-[1300px] mx-auto px-6 md:px-10 py-6">
          <p className="text-center text-muted-foreground text-xs tracking-[2px]">
            &copy; {new Date().getFullYear()} FROST NIG. LTD. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
