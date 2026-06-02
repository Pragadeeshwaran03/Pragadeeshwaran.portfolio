import React from 'react'
import { motion } from 'framer-motion'
import { FiBriefcase, FiCalendar, FiMapPin, FiCheckCircle } from 'react-icons/fi'

const experiences = [
  {
    role: 'AI & Automation Intern',
    company: 'Eastcom Systems Pte Ltd',
    location: 'Singapore (Remote)',
    period: 'Jan 2026 – May 2026',
    type: 'AI & Automation',
    color: '#38BDF8',
    icon: '🤖',
    responsibilities: [
      'Automated PDF-to-Excel workflows using AI-powered document intelligence.',
      'Built automation pipelines for structured data extraction.',
      'Worked with LLM-based automation systems.',
      'Implemented scalable validation and processing workflows.',
      'Gained hands-on experience with enterprise AI systems.',
    ],
    tags: ['AI Automation', 'LLM', 'Python', 'Document Intelligence', 'Pipeline'],
  },
  {
    role: 'Java Development Intern',
    company: 'Oasis Infobyte',
    location: 'Remote',
    period: 'Jul 2025 – Aug 2025',
    type: 'Java Development',
    color: '#22C55E',
    icon: '☕',
    responsibilities: [
      'Developed Java applications using Core Java and MySQL.',
      'Implemented CRUD functionalities for real-world applications.',
      'Optimized SQL queries for improved database performance.',
      'Improved performance through debugging and rigorous testing.',
      'Worked with Git and Agile development practices.',
    ],
    tags: ['Java', 'MySQL', 'CRUD', 'Git', 'Agile'],
  },
]

const Experience = () => {
  return (
    <div className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="section-line"></span>
          <h2 className="section-title gradient-text">Internship Experience</h2>
          <p className="section-subtitle">
            Real-world experience building production-grade software and AI systems
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent hidden md:block"></div>

          <div className="space-y-10">
            {experiences.map((exp) => (
              <div key={exp.company} className="relative md:pl-24">
                {/* Timeline dot */}
                <div
                  className="absolute left-4 top-8 w-8 h-8 rounded-full flex items-center justify-center text-lg z-10 hidden md:flex"
                  style={{ background: `${exp.color}25`, border: `2px solid ${exp.color}`, boxShadow: `0 0 20px ${exp.color}50` }}
                >
                  {exp.icon}
                </div>

                <div className="glass-card rounded-2xl p-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl pointer-events-none"
                    style={{ background: `${exp.color}10` }}></div>

                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl md:hidden">{exp.icon}</span>
                        <span className="text-xs font-bold px-3 py-1 rounded-full"
                          style={{ background: `${exp.color}20`, color: exp.color }}>
                          {exp.type}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold font-poppins text-textPrimary mt-2">{exp.role}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <FiBriefcase className="text-textSecondary text-sm" />
                        <span className="text-primary font-semibold">{exp.company}</span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 md:items-end">
                      <div className="flex items-center gap-2 text-textSecondary text-sm">
                        <FiCalendar className="text-accent" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-2 text-textSecondary text-sm">
                        <FiMapPin className="text-secondary" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-3 mb-6">
                    {exp.responsibilities.map((resp, j) => (
                      <li key={j} className="flex items-start gap-3 text-textSecondary text-sm">
                        <FiCheckCircle className="text-secondary mt-0.5 flex-shrink-0" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="text-xs font-medium px-3 py-1 rounded-full"
                        style={{ background: `${exp.color}15`, color: exp.color, border: `1px solid ${exp.color}30` }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Experience
