import React from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiCode, FiHeart } from 'react-icons/fi'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

const Footer = () => {
  const scrollTo = (href) => {
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-primary/10 bg-surface/30 backdrop-blur-md">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <FiCode className="text-bg text-lg" />
              </div>
              <span className="font-poppins font-bold text-lg">
                <span className="gradient-text-primary">Pragadeesh</span>
                <span className="text-textPrimary">waran K</span>
              </span>
            </div>
            <p className="text-textSecondary text-sm leading-relaxed mb-5">
              Software Developer · Java Full Stack Developer · AI Enthusiast
            </p>
            <p className="text-textSecondary text-sm">
              Passionate about building scalable, intelligent software solutions that make a real-world impact.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-textPrimary font-semibold mb-5 text-sm uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-3">
              {navLinks.map(link => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-textSecondary hover:text-primary transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors"></span>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-textPrimary font-semibold mb-5 text-sm uppercase tracking-widest">Get In Touch</h4>
            <div className="space-y-3 mb-6">
              <a href="mailto:vetriop03@gmail.com"
                className="flex items-center gap-3 text-textSecondary hover:text-primary transition-colors text-sm">
                <FiMail className="text-primary" />
                vetriop03@gmail.com
              </a>
              <a href="tel:+919597450441"
                className="flex items-center gap-3 text-textSecondary hover:text-primary transition-colors text-sm">
                <span className="text-primary">📞</span>
                +91 9597450441
              </a>
              <div className="flex items-center gap-3 text-textSecondary text-sm">
                <span className="text-accent">📍</span>
                Tamil Nadu, India
              </div>
            </div>

            {/* Social links */}
            <div className="flex gap-3">
              {[
                { icon: <FiGithub />, href: 'https://github.com/pragadeeshwaran', label: 'GitHub', color: '#F1F5F9' },
                { icon: <FiLinkedin />, href: 'https://linkedin.com/in/pragadeeshwaran', label: 'LinkedIn', color: '#38BDF8' },
                { icon: <FiMail />, href: 'mailto:vetriop03@gmail.com', label: 'Email', color: '#22C55E' },
              ].map(({ icon, href, label, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -3 }}
                  className="w-10 h-10 glass rounded-lg flex items-center justify-center text-lg transition-all hover:border-primary/40"
                  style={{ color }}
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-muted/50 to-transparent mb-8"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-textSecondary text-sm">
            © 2026 <span className="text-primary font-semibold">Pragadeeshwaran K</span>. All Rights Reserved.
          </p>
          <p className="text-textSecondary text-sm flex items-center gap-2">
            Built with <FiHeart className="text-red-400" /> using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
