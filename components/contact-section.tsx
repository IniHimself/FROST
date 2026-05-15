"use client"

import { useState } from 'react'
import { Phone, MapPin, Clock, Send } from 'lucide-react'

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const WHATSAPP_NUMBER = '2348056312952' // Nigerian format with country code

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Format the message for WhatsApp
    const subjectLabels: Record<string, string> = {
      general: 'General Inquiry',
      wholesale: 'Wholesale Inquiry',
      tasting: 'Tasting Event',
      partnership: 'Partnership',
      other: 'Other',
    }
    
    const whatsappMessage = `*New Inquiry from FROST Website*

*Name:* ${formData.name}
*Email:* ${formData.email}
*Phone:* ${formData.phone || 'Not provided'}
*Subject:* ${subjectLabels[formData.subject] || formData.subject}

*Message:*
${formData.message}`

    // Encode the message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage)
    
    // Open WhatsApp with the pre-filled message
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`
    window.open(whatsappUrl, '_blank')
    
    setIsSubmitting(false)
    setSubmitted(true)
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    
    // Reset success message after 5 seconds
    setTimeout(() => setSubmitted(false), 5000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <section className="py-20 md:py-32 px-6 md:px-10">
      <div className="max-w-[1300px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Information */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-[3px] text-primary mb-8">
              Contact Information
            </h2>

            {/* Phone */}
            <div className="flex items-start gap-5 mb-8 p-6 bg-card border-l-2 border-primary">
              <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-sm tracking-[2px] text-foreground mb-2 uppercase font-semibold">
                  Phone
                </h3>
                <a 
                  href="tel:08056312952" 
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  08056312952
                </a>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-5 mb-8 p-6 bg-card border-l-2 border-primary">
              <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-sm tracking-[2px] text-foreground mb-2 uppercase font-semibold">
                  Address
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Call park plaza, Trade Fair Complex,<br />
                  Lagos 100242, Lagos<br />
                  <span className="text-xs text-muted-foreground/70">Plus Code: F763+6W Lagos</span>
                </p>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="flex items-start gap-5 p-6 bg-card border-l-2 border-primary">
              <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-sm tracking-[2px] text-foreground mb-4 uppercase font-semibold">
                  Operating Hours
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-background">
                    <span className="text-xs tracking-[2px] text-primary block mb-1">MON - FRI</span>
                    <span className="text-muted-foreground text-sm">8:00 AM - 5:00 PM</span>
                  </div>
                  <div className="p-3 bg-background">
                    <span className="text-xs tracking-[2px] text-primary block mb-1">SAT - SUN</span>
                    <span className="text-red-400 text-sm">Closed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-[3px] text-primary mb-8">
              Send Us a Message
            </h2>

            {submitted && (
              <div className="mb-6 p-4 bg-primary/10 border border-primary/30 text-primary text-sm">
                WhatsApp opened! Complete sending your message there.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name *"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-4 bg-card border border-primary/20 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:shadow-[0_0_20px_rgba(212,175,55,0.05)] transition-all tracking-[1px]"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email *"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-4 bg-card border border-primary/20 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:shadow-[0_0_20px_rgba(212,175,55,0.05)] transition-all tracking-[1px]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-4 bg-card border border-primary/20 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:shadow-[0_0_20px_rgba(212,175,55,0.05)] transition-all tracking-[1px]"
                />
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-4 bg-card border border-primary/20 text-foreground focus:outline-none focus:border-primary focus:shadow-[0_0_20px_rgba(212,175,55,0.05)] transition-all tracking-[1px]"
                >
                  <option value="" className="bg-card">Select Subject *</option>
                  <option value="general" className="bg-card">General Inquiry</option>
                  <option value="wholesale" className="bg-card">Wholesale Inquiry</option>
                  <option value="tasting" className="bg-card">Tasting Event</option>
                  <option value="partnership" className="bg-card">Partnership</option>
                  <option value="other" className="bg-card">Other</option>
                </select>
              </div>

              <textarea
                name="message"
                placeholder="Your Message *"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-4 bg-card border border-primary/20 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:shadow-[0_0_20px_rgba(212,175,55,0.05)] transition-all tracking-[1px] resize-y"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="group relative inline-flex items-center gap-3 px-10 py-4 border-2 border-primary text-primary text-sm tracking-[3px] uppercase overflow-hidden transition-colors duration-400 hover:text-background disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="relative z-10">
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </span>
                <Send className="w-4 h-4 relative z-10" />
                <span className="absolute inset-0 bg-primary transform -translate-x-full group-hover:translate-x-0 transition-transform duration-400" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
