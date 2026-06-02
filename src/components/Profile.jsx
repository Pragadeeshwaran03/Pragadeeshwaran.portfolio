import React from 'react'
import { motion } from 'framer-motion'
import { FiUser, FiTarget, FiStar } from 'react-icons/fi'
import { HiOutlineAcademicCap, HiOutlineBriefcase, HiOutlineCode, HiOutlineLightningBolt } from 'react-icons/hi'

const quickFacts = [
  { Icon: HiOutlineAcademicCap, label: 'MCA Graduate', color: '#38BDF8' },
  { Icon: FiStar, label: 'CGPA 8.64', color: '#22C55E' },
  { Icon: HiOutlineCode, label: 'Java Developer', color: '#F97316' },
  { Icon: HiOutlineLightningBolt, label: 'Spring Boot Dev', color: '#A78BFA' },
  { emoji: '🤖', label: 'AI & ML Enthusiast', color: '#38BDF8' },
  { emoji: '☁️', label: 'AWS Learner', color: '#22C55E' },
  { Icon: HiOutlineBriefcase, label: '2 Internships', color: '#F97316' },
  { Icon: FiUser, label: '5+ Projects', color: '#A78BFA' },
]

const interests = [
  'Software Engineering', 'Backend Development', 'Full Stack Development',
  'Artificial Intelligence', 'Machine Learning', 'Cloud Computing', 'API Development'
]

const Profile = () => {
  return (
    <div className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="section-line"></span>
          <h2 className="section-title gradient-text">Professional Profile</h2>
          <p className="section-subtitle">
            A glimpse into my background, goals, and what drives me as a developer
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Summary */}
          <div className="lg:col-span-2">
            <div className="glass-card rounded-2xl p-8 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                  <FiUser className="text-xl" />
                </div>
                <h3 className="text-xl font-bold text-textPrimary font-poppins">Professional Summary</h3>
              </div>
              <p className="text-textSecondary leading-relaxed text-base mb-6">
                Fresh <span className="text-primary font-semibold">MCA graduate</span> with hands-on experience in{' '}
                <span className="text-secondary font-semibold">Java, Spring Boot, MySQL</span>, Machine Learning,{' '}
                <span className="text-accent font-semibold">AI/LLM automation</span>, and{' '}
                <span className="text-primary font-semibold">AWS</span>. Completed internships in Java Development and Artificial Intelligence Automation.
              </p>
              <p className="text-textSecondary leading-relaxed text-base mb-8">
                Skilled in developing scalable backend applications, RESTful APIs, cloud-based systems, and AI-powered solutions. Passionate about software engineering and eager to contribute to innovative technology teams.
              </p>
              <div className="p-5 rounded-xl border border-accent/20 bg-accent/5">
                <div className="flex items-center gap-2 mb-2">
                  <FiTarget className="text-accent text-lg" />
                  <span className="text-accent font-semibold text-sm">Career Goal</span>
                </div>
                <p className="text-textSecondary text-sm leading-relaxed">
                  To secure a Software Developer role where I can leverage my{' '}
                  <strong className="text-textPrimary">Java, Spring Boot, AI, and cloud computing</strong> skills to build impactful and scalable software solutions.
                </p>
              </div>
            </div>
          </div>

          {/* Interests */}
          <div>
            <div className="glass-card rounded-2xl p-8 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center text-secondary">
                  <FiStar className="text-xl" />
                </div>
                <h3 className="text-xl font-bold text-textPrimary font-poppins">Professional Interests</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <span key={interest} className="tag text-sm">{interest}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Facts */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
          {quickFacts.map((fact) => (
            <motion.div
              key={fact.label}
              whileHover={{ scale: 1.05, y: -4 }}
              className="glass-card rounded-xl p-5 flex flex-col items-center text-center gap-3"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-xl"
                style={{ background: `${fact.color}20`, color: fact.color }}
              >
                {fact.emoji ? fact.emoji : <fact.Icon size={20} />}
              </div>
              <span className="text-textPrimary font-semibold text-sm">{fact.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Profile
