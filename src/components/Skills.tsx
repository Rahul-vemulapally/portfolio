'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  FaJava, FaReact, FaAws, FaDocker, FaGitAlt, FaDatabase,
  FaNode, FaPython, FaAngular
} from 'react-icons/fa'
import {
  SiSpringboot, SiApachekafka, SiPostgresql, SiMysql,
  SiRedis, SiRabbitmq, SiKubernetes, SiJenkins,
  SiTypescript, SiGraphql, SiOracle, SiAmazondynamodb,
  SiElasticsearch
} from 'react-icons/si'

const skillCategories = [
  {
    title: 'Languages & Frameworks',
    skills: [
      { name: 'Java', icon: FaJava, level: 95 },
      { name: 'Spring Boot', icon: SiSpringboot, level: 95 },
      { name: 'TypeScript', icon: SiTypescript, level: 85 },
      { name: 'Python', icon: FaPython, level: 75 },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'React', icon: FaReact, level: 85 },
      { name: 'Angular', icon: FaAngular, level: 80 },
      { name: 'GraphQL', icon: SiGraphql, level: 80 },
    ],
  },
  {
    title: 'Cloud & DevOps',
    skills: [
      { name: 'AWS', icon: FaAws, level: 90 },
      { name: 'Docker', icon: FaDocker, level: 90 },
      { name: 'Kubernetes', icon: SiKubernetes, level: 80 },
      { name: 'Jenkins', icon: SiJenkins, level: 85 },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'PostgreSQL', icon: SiPostgresql, level: 90 },
      { name: 'Oracle', icon: SiOracle, level: 85 },
      { name: 'MySQL', icon: SiMysql, level: 85 },
      { name: 'DynamoDB', icon: SiAmazondynamodb, level: 80 },
      { name: 'Redis', icon: SiRedis, level: 90 },
    ],
  },
  {
    title: 'Messaging & Streaming',
    skills: [
      { name: 'Apache Kafka', icon: SiApachekafka, level: 90 },
      { name: 'RabbitMQ', icon: SiRabbitmq, level: 85 },
      { name: 'Elasticsearch', icon: SiElasticsearch, level: 75 },
    ],
  },
]

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="py-20 bg-dark/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive toolkit built over 6+ years of hands-on experience in building
            enterprise-grade applications
          </p>
        </motion.div>

        <div className="space-y-12">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
            >
              <h3 className="text-xl font-semibold text-gray-200 mb-6">{category.title}</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                    className="p-4 bg-darker/50 rounded-xl border border-gray-800 hover:border-primary/50 transition-all duration-300 group"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <skill.icon className="text-2xl text-primary group-hover:scale-110 transition-transform" />
                      <span className="text-gray-200 font-medium">{skill.name}</span>
                    </div>
                    <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: categoryIndex * 0.1 + skillIndex * 0.05 + 0.3 }}
                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
