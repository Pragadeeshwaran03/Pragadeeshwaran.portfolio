import React from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { FiDownload, FiGithub, FiLinkedin, FiMail, FiArrowDown } from 'react-icons/fi'
import { HiOutlineCode } from 'react-icons/hi'

const Hero = () => {
  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden pt-24 pb-16">
      {/* Background glow blobs */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-secondary/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-accent/5 rounded-full blur-3xl pointer-events-none" style={{transform:'translate(-50%,-50%)'}}></div>

      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6 border border-primary/20"
            >
              <span className="w-2 h-2 bg-secondary rounded-full animate-pulse"></span>
              <span className="text-textSecondary text-sm font-medium">Open to Work</span>
              <span className="w-2 h-2 bg-secondary rounded-full animate-pulse"></span>
            </motion.div>

            {/* Greeting */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-accent font-semibold text-lg mb-2"
            >
              Hi, I'm Pragadeeshwaran 👋
            </motion.p>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="font-poppins font-black text-5xl md:text-6xl xl:text-7xl leading-tight mb-4"
            >
              <span className="text-textPrimary">Pragadeesh</span>
              <br />
              <span className="gradient-text">waran K</span>
            </motion.h1>

            {/* Animated role */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xl md:text-2xl font-semibold text-primary mb-6 h-8"
            >
              <TypeAnimation
                sequence={[
                  'Software Developer', 2000,
                  'Java Full Stack Developer', 2000,
                  'Backend Developer', 2000,
                  'AI & Cloud Enthusiast', 2000,
                  'Spring Boot Expert', 2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
              <span className="typing-cursor border-r-2 border-primary ml-1 animate-pulse">|</span>
            </motion.div>

            {/* Introduction */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-textSecondary text-base md:text-lg leading-relaxed mb-8 max-w-xl"
            >
              A passionate Software Developer specializing in <span className="text-primary font-medium">Java</span>, <span className="text-secondary font-medium">Spring Boot</span>, <span className="text-accent font-medium">AI/ML</span>, and <span className="text-primary font-medium">Cloud Technologies</span>. I enjoy building scalable applications and intelligent systems that solve real-world problems.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <motion.a
                href="/resume.pdf"
                download
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
              >
                <FiDownload /> Download Resume
              </motion.a>
              <motion.button
                onClick={() => scrollTo('projects')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-outline"
              >
                <HiOutlineCode /> View Projects
              </motion.button>
              <motion.button
                onClick={() => scrollTo('contact')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-outline"
                style={{ borderColor: '#22C55E', color: '#22C55E' }}
              >
                <FiMail /> Contact Me
              </motion.button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex items-center gap-4"
            >
              <span className="text-textSecondary text-sm">Find me on</span>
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
                    whileHover={{ scale: 1.2, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 glass rounded-lg flex items-center justify-center text-lg transition-all hover:border-primary/40"
                    style={{ color }}
                  >
                    {icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Profile Image + Code Decoration */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex flex-col items-center justify-center gap-8"
          >
            {/* Profile Photo with glow */}
            <div className="relative floating">
              {/* Outer rotating ring */}
              <div className="absolute inset-0 rounded-full animate-spin-slow"
                style={{
                  background: 'conic-gradient(from 0deg, #38BDF8, #22C55E, #F97316, #38BDF8)',
                  padding: '3px',
                  borderRadius: '50%',
                }}>
              </div>

              {/* Glow rings */}
              <div className="absolute -inset-4 rounded-full bg-primary/10 blur-xl animate-pulse"></div>
              <div className="absolute -inset-8 rounded-full bg-secondary/5 blur-2xl"></div>

              {/* Image container */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full p-1"
                style={{
                  background: 'linear-gradient(135deg, #38BDF8, #22C55E, #F97316)',
                }}>
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-bg">
                  <img
                    src="/profile.png"
                    alt="Pragadeeshwaran K – Software Developer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 glass px-3 py-1.5 rounded-lg border border-primary/20"
              >
                <span className="text-primary text-xs font-bold">🚀 Java Dev</span>
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-4 -left-4 glass px-3 py-1.5 rounded-lg border border-secondary/20"
              >
                <span className="text-secondary text-xs font-bold">🤖 AI/ML</span>
              </motion.div>
              <motion.div
                animate={{ x: [0, -6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
                className="absolute top-1/2 -right-16 glass px-3 py-1.5 rounded-lg border border-accent/20"
              >
                <span className="text-accent text-xs font-bold">☁️ Cloud</span>
              </motion.div>
            </div>

            {/* Code snippet decoration */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="glass rounded-xl p-4 font-mono text-xs w-72 border border-primary/10"
            >
              <div className="flex gap-1.5 mb-3">
                <div className="w-3 h-3 rounded-full bg-red-500/70"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/70"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/70"></div>
              </div>
              <div className="space-y-1">
                <p><span className="text-accent">@SpringBootApplication</span></p>
                <p><span className="text-primary">class</span> <span className="text-secondary">Portfolio</span> {'{'}</p>
                <p className="pl-4"><span className="text-primary">String</span> name = <span className="text-accent">"Pragadeesh"</span>;</p>
                <p className="pl-4"><span className="text-primary">String</span> role = <span className="text-accent">"Dev"</span>;</p>
                <p className="pl-4"><span className="text-textSecondary">// Available for hire ✅</span></p>
                <p>{'}'}</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => scrollTo('profile')}
      >
        <span className="text-textSecondary text-xs tracking-widest uppercase">Scroll</span>
        <FiArrowDown className="text-primary text-lg" />
      </motion.div>
    </div>
  )
}

export default Hero
