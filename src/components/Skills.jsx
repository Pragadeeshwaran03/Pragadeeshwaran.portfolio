import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const skillCategories = [
  {
    title: 'Programming Languages', icon: '💻', color: '#38BDF8',
    skills: [{ name: 'Java', level: 90 }, { name: 'Python', level: 78 }, { name: 'C++', level: 72 }, { name: 'JavaScript', level: 75 }],
  },
  {
    title: 'Backend Development', icon: '⚙️', color: '#22C55E',
    skills: [{ name: 'Spring Boot', level: 88 }, { name: 'REST APIs', level: 90 }, { name: 'Hibernate', level: 80 }, { name: 'JDBC', level: 82 }, { name: 'Maven', level: 78 }],
  },
  {
    title: 'Frontend Development', icon: '🎨', color: '#F97316',
    skills: [{ name: 'HTML5', level: 88 }, { name: 'CSS3', level: 82 }, { name: 'JavaScript', level: 75 }, { name: 'Responsive Design', level: 80 }],
  },
  {
    title: 'Database', icon: '🗄️', color: '#A78BFA',
    skills: [{ name: 'MySQL', level: 87 }, { name: 'SQL Optimization', level: 80 }, { name: 'Database Design', level: 82 }, { name: 'Normalization', level: 78 }],
  },
  {
    title: 'AI & Machine Learning', icon: '🤖', color: '#F472B6',
    skills: [{ name: 'Machine Learning', level: 75 }, { name: 'Random Forest', level: 72 }, { name: 'AI Automation', level: 78 }, { name: 'LLM Tools', level: 70 }, { name: 'Predictive Analytics', level: 73 }],
  },
  {
    title: 'Cloud & Tools', icon: '☁️', color: '#38BDF8',
    skills: [{ name: 'AWS Personalize', level: 68 }, { name: 'Git & GitHub', level: 85 }, { name: 'Postman', level: 85 }, { name: 'IntelliJ IDEA', level: 90 }, { name: 'VS Code', level: 88 }],
  },
]

const SkillBar = ({ name, level, color }) => (
  <div className="mb-4">
    <div className="flex justify-between items-center mb-1.5">
      <span className="text-textPrimary text-sm font-medium">{name}</span>
      <span className="text-xs font-bold" style={{ color }}>{level}%</span>
    </div>
    <div className="skill-bar">
      <div
        className="skill-progress"
        style={{
          width: `${level}%`,
          background: `linear-gradient(90deg, ${color}99, ${color})`,
          height: '100%',
          borderRadius: '3px',
          boxShadow: `0 0 10px ${color}50`,
        }}
      />
    </div>
  </div>
)

const Skills = () => {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <div className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/30 to-transparent pointer-events-none"></div>
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <span className="section-line"></span>
          <h2 className="section-title gradient-text">Technical Skills</h2>
          <p className="section-subtitle">My technical toolkit – constantly growing and evolving</p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {skillCategories.map((cat, i) => (
            <button
              key={cat.title}
              onClick={() => setActiveTab(i)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === i
                  ? 'text-bg font-bold shadow-lg'
                  : 'glass text-textSecondary hover:text-textPrimary border border-muted/50'
              }`}
              style={activeTab === i ? { background: cat.color, boxShadow: `0 0 20px ${cat.color}50` } : {}}
            >
              <span>{cat.icon}</span>
              <span className="hidden sm:inline">{cat.title}</span>
            </button>
          ))}
        </div>

        {/* Active Skill Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="glass-card rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="text-4xl">{skillCategories[activeTab].icon}</span>
              <h3 className="text-2xl font-bold font-poppins" style={{ color: skillCategories[activeTab].color }}>
                {skillCategories[activeTab].title}
              </h3>
            </div>
            <div className="grid md:grid-cols-2 gap-x-12">
              {skillCategories[activeTab].skills.map((skill) => (
                <SkillBar key={skill.name} {...skill} color={skillCategories[activeTab].color} />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* All tech badges */}
        <div className="mt-10">
          <h3 className="text-center text-textSecondary text-sm mb-6 uppercase tracking-widest">All Technologies</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {skillCategories.flatMap(cat =>
              cat.skills.map(s => ({ name: s.name, color: cat.color }))
            ).map((skill, i) => (
              <motion.span
                key={`${skill.name}-${i}`}
                whileHover={{ scale: 1.1, y: -2 }}
                className="px-3 py-1.5 rounded-full text-xs font-semibold border cursor-default"
                style={{
                  background: `${skill.color}15`,
                  borderColor: `${skill.color}30`,
                  color: skill.color,
                }}
              >
                {skill.name}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Skills
