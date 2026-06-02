import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiGithub, FiExternalLink, FiX, FiCheckCircle, FiZap } from 'react-icons/fi'

const projects = [
  {
    id: 1,
    title: 'EasyDeals',
    subtitle: 'Intelligent E-Commerce Platform',
    description: 'A scalable e-commerce platform with role-based authentication, product management, shopping cart functionality, and AI-powered recommendations using AWS Personalize.',
    longDescription: 'EasyDeals is a full-featured e-commerce platform built with Java and Spring Boot. Features role-based authentication, comprehensive product catalog management, shopping cart and order processing, and integrates AWS Personalize for intelligent product recommendations.',
    tech: ['Java', 'Spring Boot', 'MySQL', 'AWS Personalize', 'HTML', 'CSS', 'JavaScript'],
    features: ['Authentication System', 'Product Catalog', 'Cart Management', 'Order Processing', 'AI Recommendations', 'REST APIs'],
    impact: 'Improved API response performance by 25% through optimization',
    color: '#38BDF8', icon: '🛒', category: 'Full Stack',
    github: 'https://github.com/pragadeeshwaran',
  },
  {
    id: 2,
    title: 'BurnoutGuard',
    subtitle: 'AI-Assisted Burnout Prediction System',
    description: 'An AI-powered burnout prediction platform that analyzes user activity patterns and predicts burnout risk using Random Forest machine learning algorithms.',
    longDescription: 'BurnoutGuard uses machine learning (Random Forest) to analyze employee activity and behavioral patterns, predicting burnout risk scores in real-time. Features analytics dashboard, activity tracking, and actionable insights.',
    tech: ['Java', 'Spring Boot', 'Python', 'Machine Learning', 'Random Forest', 'MySQL'],
    features: ['Burnout Prediction', 'Analytics Dashboard', 'Activity Tracking', 'Predictive Analytics', 'Real-Time Insights'],
    impact: 'Achieved 85%+ prediction accuracy using Random Forest classifier',
    color: '#F97316', icon: '🧠', category: 'AI / ML',
    github: 'https://github.com/pragadeeshwaran',
  },
  {
    id: 3,
    title: 'HealthCare AI',
    subtitle: 'Human Health Care AI System',
    description: 'An AI-powered healthcare assistant providing intelligent recommendations for common health issues and symptom analysis.',
    longDescription: 'Spring Boot application integrating AI to provide symptom-based health recommendations. Users input symptoms and receive intelligent guidance, while REST APIs power the mobile application backend.',
    tech: ['Java', 'Spring Boot', 'MySQL', 'AI Integration', 'REST API'],
    features: ['Symptom Analysis', 'AI Recommendations', 'REST API Architecture', 'User Interface', 'Healthcare Guidance'],
    impact: 'Serves as backend for both web and Android applications',
    color: '#22C55E', icon: '🏥', category: 'AI / Backend',
    github: 'https://github.com/pragadeeshwaran',
  },
  {
    id: 4,
    title: 'HealthCare Android',
    subtitle: 'Android Health Care App',
    description: 'A mobile healthcare application integrated with the Human Health Care AI backend system for real-time health guidance.',
    longDescription: 'Android application built on top of the HealthCare AI backend. Features clean mobile UI, user authentication, and real-time API integration for health guidance and symptom analysis on mobile.',
    tech: ['Android', 'Java', 'Spring Boot API', 'REST', 'Mobile'],
    features: ['Mobile App', 'API Integration', 'User Authentication', 'Real-Time Communication', 'Healthcare Support'],
    impact: 'Seamlessly integrates with the AI healthcare backend system',
    color: '#A78BFA', icon: '📱', category: 'Mobile',
    github: 'https://github.com/pragadeeshwaran',
  },
  {
    id: 5,
    title: 'ReserveEase',
    subtitle: 'Online Reservation System',
    description: 'A reservation management system to automate booking and cancellation workflows with optimized database operations.',
    longDescription: 'Complete reservation management system built with Java and MySQL. Automates the full booking lifecycle from creation to cancellation, with optimized SQL queries that significantly reduced data retrieval times.',
    tech: ['Java', 'MySQL', 'JDBC', 'SQL Optimization'],
    features: ['Booking System', 'CRUD Operations', 'Validation System', 'DB Optimization', 'Cancellation Workflow'],
    impact: 'Reduced data retrieval time by 20% through SQL query optimization',
    color: '#F472B6', icon: '📅', category: 'Backend',
    github: 'https://github.com/pragadeeshwaran',
  },
]

const categories = ['All', 'Full Stack', 'AI / ML', 'AI / Backend', 'Mobile', 'Backend']

const ProjectModal = ({ project, onClose }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="modal-overlay"
    onClick={onClose}
  >
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="glass rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto relative"
      style={{ border: `1px solid ${project.color}30` }}
      onClick={(e) => e.stopPropagation()}
    >
      <button onClick={onClose}
        className="absolute top-4 right-4 w-8 h-8 rounded-full glass flex items-center justify-center text-textSecondary hover:text-textPrimary">
        <FiX />
      </button>
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl"
          style={{ background: `${project.color}20` }}>{project.icon}</div>
        <div>
          <h3 className="text-2xl font-bold font-poppins text-textPrimary">{project.title}</h3>
          <p style={{ color: project.color }} className="font-medium">{project.subtitle}</p>
        </div>
      </div>
      <p className="text-textSecondary leading-relaxed mb-6">{project.longDescription}</p>
      <div className="mb-6">
        <h4 className="text-textPrimary font-semibold mb-3">Key Features</h4>
        <div className="grid grid-cols-2 gap-2">
          {project.features.map(f => (
            <div key={f} className="flex items-center gap-2 text-textSecondary text-sm">
              <FiCheckCircle style={{ color: project.color }} /><span>{f}</span>
            </div>
          ))}
        </div>
      </div>
      {project.impact && (
        <div className="p-4 rounded-xl mb-6"
          style={{ background: `${project.color}10`, border: `1px solid ${project.color}20` }}>
          <div className="flex items-center gap-2 mb-1">
            <FiZap style={{ color: project.color }} />
            <span className="text-sm font-semibold" style={{ color: project.color }}>Impact</span>
          </div>
          <p className="text-textSecondary text-sm">{project.impact}</p>
        </div>
      )}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.map(t => (
          <span key={t} className="text-xs px-3 py-1 rounded-full font-medium"
            style={{ background: `${project.color}15`, color: project.color, border: `1px solid ${project.color}25` }}>
            {t}
          </span>
        ))}
      </div>
      <a href={project.github} target="_blank" rel="noopener noreferrer"
        className="btn-outline w-full justify-center text-sm py-2.5">
        <FiGithub /> View Code
      </a>
    </motion.div>
  </motion.div>
)

const ProjectCard = ({ project, onOpen }) => (
  <motion.div
    whileHover={{ y: -6, scale: 1.02 }}
    transition={{ duration: 0.2 }}
    className="glass-card rounded-2xl overflow-hidden cursor-pointer relative group"
    onClick={() => onOpen(project)}
  >
    <div className="h-1.5 w-full" style={{ background: `linear-gradient(90deg, ${project.color}, ${project.color}60)` }}></div>
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl"
          style={{ background: `${project.color}20` }}>{project.icon}</div>
        <span className="text-xs px-3 py-1 rounded-full font-semibold"
          style={{ background: `${project.color}15`, color: project.color }}>{project.category}</span>
      </div>
      <h3 className="text-lg font-bold text-textPrimary font-poppins mb-1">{project.title}</h3>
      <p className="text-sm font-medium mb-3" style={{ color: project.color }}>{project.subtitle}</p>
      <p className="text-textSecondary text-sm leading-relaxed mb-5 line-clamp-3">{project.description}</p>
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tech.slice(0, 4).map(t => (
          <span key={t} className="text-xs px-2 py-0.5 rounded-full"
            style={{ background: `${project.color}10`, color: project.color, border: `1px solid ${project.color}20` }}>
            {t}
          </span>
        ))}
        {project.tech.length > 4 && (
          <span className="text-xs px-2 py-0.5 rounded-full text-textSecondary bg-muted/30">+{project.tech.length - 4}</span>
        )}
      </div>
      <div className="flex gap-3">
        <a href={project.github} target="_blank" rel="noopener noreferrer"
          onClick={e => e.stopPropagation()}
          className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium border text-textSecondary hover:text-textPrimary hover:border-primary/40 border-muted/50 transition-all">
          <FiGithub /> Code
        </a>
        <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-bold text-bg"
          style={{ background: project.color }}>
          <FiExternalLink /> Details
        </button>
      </div>
    </div>
  </motion.div>
)

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  const filtered = activeCategory === 'All' ? projects : projects.filter(p => p.category === activeCategory)

  return (
    <div className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/20 to-transparent pointer-events-none"></div>
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <span className="section-line"></span>
          <h2 className="section-title gradient-text">Featured Projects</h2>
          <p className="section-subtitle">
            A showcase of my best work – from AI-powered systems to scalable backends
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-primary text-bg font-bold'
                  : 'glass text-textSecondary hover:text-primary border border-muted/50'
              }`}
              style={activeCategory === cat ? { boxShadow: '0 0 20px rgba(56,189,248,0.4)' } : {}}>
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={setSelectedProject} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}

export default Projects
