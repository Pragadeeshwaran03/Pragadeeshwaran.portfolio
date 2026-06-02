import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiSend, FiCheckCircle } from 'react-icons/fi'

const contactInfo = [
  { icon: FiMail, label: 'Email', value: 'vetriop03@gmail.com', href: 'mailto:vetriop03@gmail.com', color: '#38BDF8' },
  { icon: FiPhone, label: 'Phone', value: '+91 9597450441', href: 'tel:+919597450441', color: '#22C55E' },
  { icon: FiMapPin, label: 'Location', value: 'Tamil Nadu, India', href: '#', color: '#F97316' },
]

const socialLinks = [
  { icon: FiGithub, href: 'https://github.com/pragadeeshwaran', label: 'GitHub', color: '#F1F5F9' },
  { icon: FiLinkedin, href: 'https://linkedin.com/in/pragadeeshwaran', label: 'LinkedIn', color: '#38BDF8' },
  { icon: FiMail, href: 'mailto:vetriop03@gmail.com', label: 'Email', color: '#22C55E' },
]

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    setSubmitted(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <div className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/20 to-transparent pointer-events-none"></div>
      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-16">
          <span className="section-line"></span>
          <h2 className="section-title">
            <span className="text-textPrimary">Let's Build Something </span>
            <span className="gradient-text">Amazing Together</span>
          </h2>
          <p className="section-subtitle">
            Open to full-time roles, internships, and freelance projects. Let's connect!
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left: Info */}
          <div className="lg:col-span-2 space-y-5">
            <div className="glass rounded-2xl p-6 border border-secondary/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-3 h-3 bg-secondary rounded-full animate-pulse"></div>
                <span className="text-secondary font-semibold">Available for Opportunities</span>
              </div>
              <p className="text-textSecondary text-sm">
                Currently open to <strong className="text-textPrimary">full-time positions</strong>, internships, and exciting projects. Feel free to reach out!
              </p>
            </div>

            {contactInfo.map(({ icon: Icon, label, value, href, color }) => (
              <motion.a
                key={label}
                href={href}
                whileHover={{ x: 5 }}
                transition={{ duration: 0.15 }}
                className="glass-card rounded-xl p-5 flex items-center gap-4 block"
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${color}20`, color }}>
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-textSecondary text-xs mb-0.5">{label}</p>
                  <p className="text-textPrimary font-semibold text-sm">{value}</p>
                </div>
              </motion.a>
            ))}

            <div className="glass rounded-xl p-5">
              <p className="text-textSecondary text-xs mb-4 uppercase tracking-widest">Find Me Online</p>
              <div className="flex gap-3">
                {socialLinks.map(({ icon: Icon, href, label, color }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    whileHover={{ scale: 1.15, y: -3 }}
                    className="w-11 h-11 glass rounded-xl flex items-center justify-center text-xl"
                    style={{ color }}
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3">
            <div className="glass rounded-2xl p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 gap-5">
                  <div className="w-20 h-20 rounded-full bg-secondary/20 flex items-center justify-center">
                    <FiCheckCircle className="text-secondary text-4xl" />
                  </div>
                  <h3 className="text-2xl font-bold text-textPrimary font-poppins">Message Sent!</h3>
                  <p className="text-textSecondary text-center">Thank you for reaching out. I'll get back to you as soon as possible!</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-textSecondary text-xs mb-1.5 block font-medium uppercase tracking-wider">Your Name</label>
                      <input type="text" name="name" id="contact-name" value={formData.name}
                        onChange={handleChange} required placeholder="John Doe" className="form-input" />
                    </div>
                    <div>
                      <label className="text-textSecondary text-xs mb-1.5 block font-medium uppercase tracking-wider">Email Address</label>
                      <input type="email" name="email" id="contact-email" value={formData.email}
                        onChange={handleChange} required placeholder="john@company.com" className="form-input" />
                    </div>
                  </div>
                  <div>
                    <label className="text-textSecondary text-xs mb-1.5 block font-medium uppercase tracking-wider">Subject</label>
                    <input type="text" name="subject" id="contact-subject" value={formData.subject}
                      onChange={handleChange} required placeholder="Job Opportunity / Project Inquiry" className="form-input" />
                  </div>
                  <div>
                    <label className="text-textSecondary text-xs mb-1.5 block font-medium uppercase tracking-wider">Message</label>
                    <textarea name="message" id="contact-message" value={formData.message}
                      onChange={handleChange} required rows={5}
                      placeholder="Tell me about the opportunity or project..."
                      className="form-input resize-none" />
                  </div>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={loading}
                    className="w-full btn-primary justify-center py-4 text-base"
                    id="contact-submit"
                  >
                    {loading ? (
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full border-2 border-bg/30 border-t-bg animate-spin"></div>
                        <span>Sending...</span>
                      </div>
                    ) : (
                      <><FiSend /> Send Message</>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
