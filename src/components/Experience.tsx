'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaBriefcase, FaGraduationCap } from 'react-icons/fa'

const experiences = [
  {
    type: 'work',
    title: 'Software Engineer II',
    company: 'American Express',
    location: 'Phoenix, AZ',
    period: 'January 2024 - Present',
    description: [
      'Architecting scalable backend microservices using Java (Vert.x, Spring Boot) for high-throughput financial applications',
      'Integrated Redis distributed caching, reducing query latency by ~50% across high-traffic REST APIs',
      'Implemented GraphQL query layer within micro-frontend architecture, reducing data over-fetching by ~40%',
      'Led development of automated testing frameworks using Cucumber (BDD), Playwright, and Jest',
    ],
    tech: ['Java', 'Spring Boot', 'Vert.x', 'GraphQL', 'Redis', 'React', 'AWS ECS', 'RabbitMQ'],
  },
  {
    type: 'work',
    title: 'Software Engineer I',
    company: 'Equifax',
    location: 'Atlanta, GA',
    period: 'August 2022 - December 2023',
    description: [
      'Designed cloud-native backend services leveraging AWS Lambda, API Gateway, and DynamoDB',
      'Orchestrated end-to-end CI/CD pipelines using Jenkins, Git, Maven, and Gradle',
      'Optimized asynchronous processing workflows, reducing page load times by ~60%',
      'Built Single-Page Applications using Angular and TypeScript with modular UI components',
    ],
    tech: ['Java', 'AWS Lambda', 'API Gateway', 'DynamoDB', 'Angular', 'TypeScript', 'Jenkins'],
  },
  {
    type: 'education',
    title: 'Graduate Teaching Assistant',
    company: 'University of Dayton',
    location: 'Ohio',
    period: 'March 2021 - July 2022',
    description: [
      'Facilitated student mastery of core Computer Science concepts through technical tutorials',
      'Evaluated 100+ weekly assignments while maintaining 24-hour feedback turnaround',
      'Provided 1-on-1 technical mentorship to improve student performance',
    ],
    tech: ['Computer Science', 'Algorithms', 'Data Structures', 'Mentorship'],
  },
  {
    type: 'work',
    title: 'Software Engineer',
    company: 'Tech Mahindra',
    location: 'Hyderabad, India',
    period: 'May 2018 - December 2020',
    description: [
      'Modernized legacy monolithic retail platforms into Spring Boot microservices',
      'Architected real-time data pipelines with Apache Kafka, processing 50K+ transactions/hour',
      'Implemented service discovery using Netflix Eureka and Zuul for dynamic scaling',
      'Optimized Oracle database performance via PL/SQL, supporting 10K+ concurrent connections',
    ],
    tech: ['Java', 'Spring Boot', 'Spring Cloud', 'Apache Kafka', 'Oracle', 'ELK Stack', 'Eureka'],
  },
]

const education = [
  {
    degree: 'Master of Science in Computer Science',
    school: 'University of Dayton',
    period: 'January 2021 - August 2022',
  },
  {
    degree: 'Bachelor\'s in Electronics and Communication Engineering',
    school: 'Jawaharlal Nehru Technological University',
    period: 'September 2013 - May 2017',
  },
]

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            Professional <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-px h-full w-0.5 bg-gradient-to-b from-primary to-secondary" />

          {/* Experience items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-darker z-10" />

                {/* Content */}
                <div className={`ml-8 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <div className="p-6 bg-dark/50 rounded-xl border border-gray-800 hover:border-primary/50 transition-all duration-300">
                    <div className="flex items-center gap-2 text-primary mb-2">
                      {exp.type === 'work' ? <FaBriefcase /> : <FaGraduationCap />}
                      <span className="text-sm">{exp.period}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-200">{exp.title}</h3>
                    <p className="text-primary font-medium">{exp.company}</p>
                    <p className="text-gray-500 text-sm mb-4">{exp.location}</p>
                    <ul className="space-y-2 mb-4">
                      {exp.description.map((item, i) => (
                        <li key={i} className="text-gray-400 text-sm flex items-start gap-2">
                          <span className="text-primary mt-1.5">▹</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs bg-primary/10 text-primary rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-20"
        >
          <h3 className="text-2xl font-bold mb-8 text-center">
            <span className="text-gradient">Education</span>
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {education.map((edu, index) => (
              <div
                key={index}
                className="p-6 bg-dark/50 rounded-xl border border-gray-800 hover:border-primary/50 transition-all duration-300"
              >
                <FaGraduationCap className="text-2xl text-primary mb-3" />
                <h4 className="text-lg font-semibold text-gray-200">{edu.degree}</h4>
                <p className="text-primary">{edu.school}</p>
                <p className="text-gray-500 text-sm">{edu.period}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
