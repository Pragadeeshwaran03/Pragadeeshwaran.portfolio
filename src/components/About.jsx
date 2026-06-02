import React from 'react'
import { motion } from 'framer-motion'

const stats = [
  { emoji: '🎓', value: '8.64', label: 'CGPA', color: '#38BDF8' },
  { emoji: '💼', value: '2+', label: 'Internships', color: '#22C55E' },
  { emoji: '🚀', value: '5+', label: 'Projects', color: '#F97316' },
  { emoji: '📜', value: '4+', label: 'Certifications', color: '#A78BFA' },
  { emoji: '⚡', value: '3+', label: 'Tech Stacks', color: '#38BDF8' },
]

const infoItems = [
  { label: 'Name', value: 'Pragadeeshwaran K' },
  { label: 'Degree', value: 'MCA' },
  { label: 'Location', value: 'Tamil Nadu, India' },
  { label: 'Email', value: 'vetriop03@gmail.com' },
  { label: 'Focus', value: 'Java / Spring Boot / AI' },
  { label: 'Status', value: '✅ Open to Work' },
]

const About = () => {
  return (
    <div className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/20 to-transparent pointer-events-none"></div>
      <div className="max-w-7xl mx-auto relative">

        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="section-line"></span>
          <h2 className="section-title">
            <span className="text-textPrimary">Turning Ideas into </span>
            <span className="gradient-text">Scalable Software</span>
          </h2>
          <p className="section-subtitle">
            Passionate about building elegant solutions to complex problems
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Left: Bio + Info */}
          <div className="space-y-6">
            <div className="glass-card rounded-2xl p-8">
              <p className="text-textSecondary text-base leading-relaxed mb-5">
                I am an <span className="text-primary font-semibold">MCA graduate</span> passionate about software development, backend engineering, cloud technologies, and artificial intelligence. My expertise lies in building scalable applications using{' '}
                <span className="text-secondary font-semibold">Java, Spring Boot, MySQL, REST APIs, and AWS</span> services.
              </p>
              <p className="text-textSecondary text-base leading-relaxed mb-5">
                I have practical experience through internships in{' '}
                <span className="text-accent font-semibold">Java Development</span> and{' '}
                <span className="text-primary font-semibold">AI-powered automation</span>, where I worked on real-world applications and automation workflows.
              </p>
              <p className="text-textSecondary text-base leading-relaxed">
                I enjoy solving complex problems, designing efficient systems, and{' '}
                <span className="text-secondary font-semibold">continuously learning emerging technologies</span> to create impactful digital solutions.
              </p>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-4">
              {infoItems.map(({ label, value }) => (
                <div key={label} className="glass rounded-xl p-4">
                  <p className="text-textSecondary text-xs mb-1">{label}</p>
                  <p className="text-textPrimary font-semibold text-sm">{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Stats */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ scale: 1.05, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="glass-card rounded-2xl p-6 flex flex-col items-center text-center"
                >
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl mb-3"
                    style={{ background: `${stat.color}20` }}
                  >
                    {stat.emoji}
                  </div>
                  <div
                    className="text-4xl font-black font-poppins mb-1"
                    style={{ color: stat.color }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-textSecondary text-sm font-medium">{stat.label}</div>
                </motion.div>
              ))}

              {/* MCA card spanning 2 cols */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className="glass-card rounded-2xl p-6 col-span-2 flex items-center gap-4"
                style={{ background: 'linear-gradient(135deg, rgba(56,189,248,0.1), rgba(34,197,94,0.05))' }}
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/30 to-secondary/20 flex items-center justify-center text-2xl flex-shrink-0">
                  🎓
                </div>
                <div>
                  <p className="text-textPrimary font-bold text-lg">MCA Graduate</p>
                  <p className="text-textSecondary text-sm">Excel Engineering College · Anna University · CGPA 8.64</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
