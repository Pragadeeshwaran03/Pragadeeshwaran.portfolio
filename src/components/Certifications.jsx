import React from 'react'
import { motion } from 'framer-motion'
import { FiAward } from 'react-icons/fi'

const certifications = [
  { title: 'Java Developer', issuer: 'Infosys Springboard', icon: '☕', color: '#F97316', badge: 'Java' },
  { title: 'Introduction to MySQL', issuer: 'Infosys Springboard', icon: '🗄️', color: '#38BDF8', badge: 'Database' },
  { title: 'Cloud Computing', issuer: 'IBM SkillsBuild', icon: '☁️', color: '#22C55E', badge: 'Cloud' },
  { title: 'AI Foundation', issuer: 'TNSDC', icon: '🤖', color: '#A78BFA', badge: 'AI' },
]

const Certifications = () => {
  return (
    <div className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/20 to-transparent pointer-events-none"></div>
      <div className="max-w-5xl mx-auto relative">
        <div className="text-center mb-16">
          <span className="section-line"></span>
          <h2 className="section-title gradient-text">Certifications</h2>
          <p className="section-subtitle">Professional credentials and continuous learning</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert) => (
            <motion.div
              key={cert.title}
              whileHover={{ y: -8, scale: 1.03 }}
              transition={{ duration: 0.2 }}
              className="glass-card rounded-2xl p-6 flex flex-col items-center text-center relative overflow-hidden group"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"
                style={{ background: `radial-gradient(circle at center, ${cert.color}10, transparent)` }}></div>

              <div className="absolute top-4 right-4">
                <span className="text-xs px-2 py-0.5 rounded-full font-bold"
                  style={{ background: `${cert.color}20`, color: cert.color }}>{cert.badge}</span>
              </div>

              <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl mb-5 relative"
                style={{ background: `${cert.color}15`, border: `2px solid ${cert.color}30` }}>
                {cert.icon}
                <div className="absolute -bottom-2 -right-2 w-7 h-7 rounded-full bg-bg flex items-center justify-center"
                  style={{ border: `2px solid ${cert.color}` }}>
                  <FiAward style={{ color: cert.color }} className="text-xs" />
                </div>
              </div>

              <h3 className="text-textPrimary font-bold text-base mb-2 font-poppins leading-tight">{cert.title}</h3>
              <p className="text-textSecondary text-sm">{cert.issuer}</p>

              <div className="mt-4 w-full h-0.5 rounded-full"
                style={{ background: `linear-gradient(90deg, transparent, ${cert.color}, transparent)` }}></div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Certifications
