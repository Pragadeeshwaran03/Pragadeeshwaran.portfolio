import React from 'react'
import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'

const achievements = [
  {
    icon: '🌏', title: 'International AI Internship', color: '#38BDF8', highlight: 'Singapore · Remote',
    description: 'Completed a prestigious international AI internship with Singapore-based Eastcom Systems Pte Ltd, working on enterprise-level AI automation.',
  },
  {
    icon: '🤖', title: 'AI-Powered Applications', color: '#22C55E', highlight: 'ML & AI',
    description: 'Developed multiple AI-powered software applications including burnout prediction, healthcare AI, and LLM-based automation systems.',
  },
  {
    icon: '⚙️', title: 'Scalable Backend Systems', color: '#F97316', highlight: 'Spring Boot',
    description: 'Built production-ready Spring Boot backend systems with RESTful APIs, achieving 25% performance improvement in API response times.',
  },
  {
    icon: '☁️', title: 'AWS Cloud Integration', color: '#A78BFA', highlight: 'AWS Cloud',
    description: 'Successfully integrated AWS Personalize recommendation services into a full-scale e-commerce platform with intelligent product suggestions.',
  },
  {
    icon: '🎓', title: 'Academic Excellence', color: '#F472B6', highlight: 'CGPA 8.64',
    description: 'Maintained a strong CGPA of 8.64/10 throughout MCA program at Excel Engineering College, demonstrating consistent academic performance.',
  },
]

const Achievements = () => {
  return (
    <div className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="section-line"></span>
          <h2 className="section-title gradient-text">Achievements</h2>
          <p className="section-subtitle">Milestones and accomplishments I'm proud of</p>
        </div>

        <div className="space-y-5">
          {achievements.map((ach) => (
            <motion.div
              key={ach.title}
              whileHover={{ x: 6 }}
              transition={{ duration: 0.2 }}
              className="glass-card rounded-2xl p-6 flex items-start gap-5 relative overflow-hidden group"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl"
                style={{ background: ach.color }}></div>
              <div className="absolute right-0 top-0 bottom-0 w-32 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(to left, ${ach.color}08, transparent)` }}></div>

              <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                style={{ background: `${ach.color}15`, border: `1.5px solid ${ach.color}30` }}>
                {ach.icon}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="text-textPrimary font-bold text-lg font-poppins">{ach.title}</h3>
                  <span className="text-xs px-3 py-1 rounded-full font-semibold flex-shrink-0"
                    style={{ background: `${ach.color}15`, color: ach.color }}>{ach.highlight}</span>
                </div>
                <p className="text-textSecondary text-sm leading-relaxed">{ach.description}</p>
              </div>

              <FiStar style={{ color: ach.color }} className="flex-shrink-0 mt-1 opacity-50 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Achievements
