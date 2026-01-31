'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaCode, FaCloud, FaDatabase, FaCogs } from 'react-icons/fa'

const highlights = [
  {
    icon: FaCode,
    title: 'Backend Development',
    description: 'Expert in Java, Spring Boot, and Vert.x for building reactive, non-blocking microservices',
  },
  {
    icon: FaCloud,
    title: 'Cloud Architecture',
    description: 'AWS certified with experience in ECS, Lambda, API Gateway, and serverless architectures',
  },
  {
    icon: FaDatabase,
    title: 'Data Engineering',
    description: 'Proficient in PostgreSQL, Oracle, DynamoDB, and Redis caching strategies',
  },
  {
    icon: FaCogs,
    title: 'Event-Driven Systems',
    description: 'Specialized in Apache Kafka and RabbitMQ for high-throughput message processing',
  },
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-2xl font-semibold mb-6 text-gray-200">
              Building Scalable Systems That Matter
            </h3>
            <div className="space-y-4 text-gray-400">
              <p>
                I&apos;m a <span className="text-primary">Software Engineer II at American Express</span>,
                where I architect and develop high-throughput financial applications that process
                millions of transactions daily.
              </p>
              <p>
                With a <span className="text-primary">Master&apos;s in Computer Science</span> from the
                University of Dayton and 6+ years of industry experience, I specialize in transforming
                complex business requirements into elegant, scalable solutions.
              </p>
              <p>
                My expertise spans the full software development lifecycle, from designing
                distributed architectures to implementing CI/CD pipelines that ensure
                reliable, zero-downtime deployments.
              </p>
              <p>
                I&apos;m passionate about <span className="text-primary">event-driven architectures</span>,
                <span className="text-primary"> cloud-native development</span>, and building systems
                that can scale to meet tomorrow&apos;s demands.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="p-6 bg-dark/50 rounded-xl border border-gray-800 hover:border-primary/50 transition-all duration-300 group"
              >
                <item.icon className="text-3xl text-primary mb-4 group-hover:scale-110 transition-transform" />
                <h4 className="text-lg font-semibold text-gray-200 mb-2">{item.title}</h4>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
