import React from 'react'
import { motion } from 'framer-motion'
import { FiCalendar, FiAward } from 'react-icons/fi'
import { HiOutlineAcademicCap } from 'react-icons/hi'

const educations = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Excel Engineering College',
    university: 'Anna University',
    period: '2024 – 2026',
    score: 'CGPA: 8.64 / 10',
    icon: '🎓',
    color: '#38BDF8',
    highlights: ['AI & Machine Learning', 'Advanced Java', 'Cloud Computing', 'Software Engineering'],
  },
  {
    degree: 'Bachelor of Science in Computer Science',
    institution: 'Government Arts College',
    university: 'Bharathidasan University',
    period: '2021 – 2024',
    score: 'Percentage: 78%',
    icon: '📚',
    color: '#22C55E',
    highlights: ['Core Java', 'Database Management', 'Data Structures', 'Web Technologies'],
  },
]

const Education = () => {
  return (
    <div className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="section-line"></span>
          <h2 className="section-title gradient-text">Education</h2>
          <p className="section-subtitle">My academic journey and foundations</p>
        </div>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-secondary hidden md:block"></div>

          <div className="space-y-8">
            {educations.map((edu) => (
              <div key={edu.degree} className="relative md:pl-24">
                <div className="absolute left-4 top-8 w-8 h-8 rounded-full flex items-center justify-center text-lg z-10 hidden md:flex"
                  style={{ background: `${edu.color}20`, border: `2px solid ${edu.color}`, boxShadow: `0 0 20px ${edu.color}50` }}>
                  {edu.icon}
                </div>

                <motion.div
                  whileHover={{ x: 4 }}
                  className="glass-card rounded-2xl p-8 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl pointer-events-none"
                    style={{ background: `${edu.color}08` }}></div>

                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl md:hidden">{edu.icon}</span>
                        <h3 className="text-xl font-bold text-textPrimary font-poppins">{edu.degree}</h3>
                      </div>
                      <div className="flex items-center gap-2 mb-1">
                        <HiOutlineAcademicCap style={{ color: edu.color }} />
                        <span className="font-semibold" style={{ color: edu.color }}>{edu.institution}</span>
                      </div>
                      <p className="text-textSecondary text-sm">{edu.university}</p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-textSecondary text-sm">
                        <FiCalendar style={{ color: edu.color }} />
                        <span>{edu.period}</span>
                      </div>
                      <div className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold"
                        style={{ background: `${edu.color}20`, color: edu.color }}>
                        <FiAward /><span>{edu.score}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {edu.highlights.map(h => (
                      <span key={h} className="text-xs px-3 py-1 rounded-full font-medium"
                        style={{ background: `${edu.color}10`, color: edu.color, border: `1px solid ${edu.color}25` }}>
                        {h}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Education
