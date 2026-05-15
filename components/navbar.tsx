"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { Logo } from './logo'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-xl shadow-[0_4px_30px_rgba(212,175,55,0.08)]'
            : 'bg-background/85 backdrop-blur-xl'
        } border-b border-primary/15`}
      >
        <div className="max-w-[1300px] mx-auto px-6 md:px-10">
          <div className="flex items-center justify-between h-20 md:h-[85px]">
            <Link href="/" className="flex items-center gap-3">
              <Logo className="w-12 h-12" />
              <div className="leading-none">
                <span className="text-primary text-xl md:text-2xl font-bold tracking-[4px] block">
                  FROST
                </span>
                <span className="text-muted-foreground text-[10px] tracking-[5px] font-normal">
                  WINERY & SPIRITS
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <ul className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`relative text-xs tracking-[3px] uppercase py-2 transition-colors duration-300 hover:text-primary ${
                      pathname === link.href ? 'text-primary' : 'text-muted-foreground'
                    } group`}
                  >
                    {link.label}
                    <span
                      className={`absolute bottom-0 left-0 h-[1px] bg-primary transition-all duration-300 ${
                        pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </Link>
                </li>
              ))}
            </ul>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-primary z-[1001] p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 bg-background/98 backdrop-blur-3xl z-[999] flex flex-col items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.77,0.2,0.05,1.0)] md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {navLinks.map((link, index) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setIsOpen(false)}
            className={`text-2xl md:text-3xl tracking-[6px] my-5 transition-colors duration-300 hover:text-primary ${
              pathname === link.href ? 'text-primary' : 'text-foreground'
            }`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </>
  )
}
