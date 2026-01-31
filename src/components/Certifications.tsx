'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaCertificate, FaAward } from 'react-icons/fa'
import { SiOracle, SiMicrosoftazure, SiGooglecloud } from 'react-icons/si'

const certifications = [
  {
    name: 'Oracle Certified Associate Java Programmer',
    issuer: 'Oracle',
    icon: SiOracle,
    color: 'text-red-500',
    bgColor: 'bg-red-500/10',
    description: 'Demonstrates core Java programming proficiency and understanding of Java fundamentals',
  },
  {
    name: 'Azure AI Fundamentals',
    issuer: 'Microsoft Azure',
    icon: SiMicrosoftazure,
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/10',
    description: 'Knowledge of machine learning and AI workloads on Microsoft Azure',
  },
  {
    name: 'Generative AI Fundamentals',
    issuer: 'Google Cloud',
    icon: SiGooglecloud,
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-500/10',
    description: 'Understanding of generative AI concepts and applications in cloud environments',
  },
]

const achievements = [
  {
    title: '50% Query Latency Reduction',
    description: 'Implemented Redis distributed caching at American Express',
  },
  {
    title: '50K+ Transactions/Hour',
    description: 'Built Kafka pipelines processing high-volume real-time data',
  },
  {
    title: '40% Less Data Over-fetching',
    description: 'Optimized API layer with GraphQL implementation',
  },
  {
    title: '60% Faster Page Loads',
    description: 'Improved async processing workflows at Equifax',
  },
]

export default function Certifications() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="certifications" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            Certifications & <span className="text-gradient">Achievements</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto" />
        </motion.div>

        {/* Certifications */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 bg-dark/50 rounded-xl border border-gray-800 hover:border-primary/50 transition-all duration-300 group"
            >
              <div className={`w-16 h-16 ${cert.bgColor} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <cert.icon className={`text-3xl ${cert.color}`} />
              </div>
              <h3 className="text-lg font-semibold text-gray-200 mb-1">{cert.name}</h3>
              <p className="text-primary text-sm mb-3">{cert.issuer}</p>
              <p className="text-gray-400 text-sm">{cert.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold mb-8 text-center">
            Key <span className="text-gradient">Impact</span>
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                className="p-4 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl border border-primary/20 text-center"
              >
                <FaAward className="text-2xl text-primary mx-auto mb-2" />
                <h4 className="text-xl font-bold text-gradient">{achievement.title}</h4>
                <p className="text-gray-400 text-sm mt-1">{achievement.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
