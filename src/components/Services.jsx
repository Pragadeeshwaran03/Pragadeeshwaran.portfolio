import React from 'react'
import { motion } from 'framer-motion'

const services = [
  {
    icon: '☕', title: 'Java Development', color: '#F97316',
    description: 'Building robust, high-performance Java applications with clean architecture, design patterns, and enterprise-grade solutions.',
    features: ['Core Java', 'OOP Design', 'Performance Optimization', 'Enterprise Apps'],
  },
  {
    icon: '⚙️', title: 'Spring Boot Backend', color: '#38BDF8',
    description: 'Developing scalable microservices and backend systems using Spring Boot with secure authentication and optimized data access layers.',
    features: ['Microservices', 'Security Config', 'Data JPA', 'Caching'],
  },
  {
    icon: '🔌', title: 'REST API Development', color: '#22C55E',
    description: 'Designing and building RESTful APIs following best practices — documented, versioned, tested, and production-ready.',
    features: ['API Design', 'OpenAPI Docs', 'Versioning', 'Postman Testing'],
  },
  {
    icon: '🗄️', title: 'Database Design', color: '#A78BFA',
    description: 'Creating optimized relational database schemas, writing efficient SQL queries, and implementing proper normalization strategies.',
    features: ['MySQL', 'Schema Design', 'Query Optimization', 'Indexing'],
  },
  {
    icon: '🤖', title: 'AI & ML Solutions', color: '#F472B6',
    description: 'Developing AI-powered features including predictive models, automation pipelines, and LLM-based intelligent workflows.',
    features: ['ML Models', 'AI Automation', 'LLM Integration', 'Data Analytics'],
  },
  {
    icon: '🌐', title: 'Full Stack Development', color: '#38BDF8',
    description: 'End-to-end web application development covering frontend interfaces integrated with powerful Spring Boot backends.',
    features: ['HTML/CSS/JS', 'Spring Boot API', 'MySQL Database', 'Deployment'],
  },
]

const Services = () => {
  return (
    <div className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/20 to-transparent pointer-events-none"></div>
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <span className="section-line"></span>
          <h2 className="section-title gradient-text">Services</h2>
          <p className="section-subtitle">What I can build for you — from idea to production</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <motion.div
              key={service.title}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className="glass-card rounded-2xl p-7 relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 right-0 h-0.5"
                style={{ background: `linear-gradient(90deg, transparent, ${service.color}, transparent)` }}></div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
                style={{ background: `radial-gradient(circle at top left, ${service.color}08, transparent 60%)` }}></div>

              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-5"
                style={{ background: `${service.color}15`, border: `1.5px solid ${service.color}25` }}>
                {service.icon}
              </div>

              <h3 className="text-textPrimary font-bold text-lg font-poppins mb-3">{service.title}</h3>
              <p className="text-textSecondary text-sm leading-relaxed mb-5">{service.description}</p>

              <div className="grid grid-cols-2 gap-2">
                {service.features.map(f => (
                  <div key={f} className="flex items-center gap-1.5 text-xs text-textSecondary">
                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: service.color }}></div>
                    {f}
                  </div>
                ))}
              </div>

              <div className="mt-5 h-px"
                style={{ background: `linear-gradient(90deg, ${service.color}40, transparent)` }}></div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Services
