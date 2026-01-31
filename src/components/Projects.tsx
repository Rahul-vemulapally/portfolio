'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

const projects = [
  {
    title: 'BookStore Distributed Application',
    description: 'A comprehensive microservices-based e-commerce bookstore featuring service discovery, API gateway, centralized configuration, and distributed caching. Implements circuit breaker patterns for fault tolerance.',
    tech: ['Java', 'Spring Boot', 'Spring Cloud', 'Docker', 'PostgreSQL', 'Redis', 'Eureka'],
    github: 'https://github.com/Rahul-vemulapally/BookStoreApp-Distributed-Application',
    highlights: ['Microservices Architecture', 'Service Discovery', 'Circuit Breaker Pattern'],
  },
  {
    title: 'Event-Driven Microservices',
    description: 'Real-time event streaming platform using Apache Kafka for Twitter data processing. Features Elasticsearch integration for fast search capabilities and Kafka Streams for real-time analytics.',
    tech: ['Java', 'Spring Boot', 'Apache Kafka', 'Elasticsearch', 'Docker', 'Kafka Streams'],
    github: 'https://github.com/Rahul-vemulapally/Event-driven-microservices',
    highlights: ['Event Sourcing', 'Stream Processing', 'Real-time Analytics'],
  },
  {
    title: 'Spring Reddit Clone',
    description: 'Full-stack Reddit clone with complete authentication system using JWT, subreddit management, voting system, and threaded comments. Implements async email verification and refresh tokens.',
    tech: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'MySQL', 'Thymeleaf'],
    github: 'https://github.com/Rahul-vemulapally/spring-reddit-clone',
    highlights: ['JWT Authentication', 'REST API', 'Email Verification'],
  },
  {
    title: 'Distributed Key-Value Store',
    description: 'A distributed key-value store implementing consistent hashing for data partitioning, vector clocks for conflict resolution, and epidemic protocol for replication across nodes.',
    tech: ['Java', 'Distributed Systems', 'Consistent Hashing', 'Protocol Buffers', 'Gossip Protocol'],
    github: 'https://github.com/Rahul-vemulapally/distributed-key-value-store',
    highlights: ['Consistent Hashing', 'Vector Clocks', 'Replication'],
  },
  {
    title: 'Wikipedia Search Engine',
    description: 'Information retrieval system with inverted indexing and TF-IDF ranking algorithm for searching Wikipedia articles. Implements efficient storage and retrieval mechanisms for large datasets.',
    tech: ['Python', 'NLP', 'Information Retrieval', 'TF-IDF', 'Inverted Index'],
    github: 'https://github.com/Rahul-vemulapally/wikipedia-search-engine',
    highlights: ['Text Processing', 'Search Ranking', 'Large-scale Data'],
  },
  {
    title: 'RabbitMQ Demo Application',
    description: 'Demonstration of message queue patterns using RabbitMQ with Spring Boot. Showcases publisher-subscriber, work queues, and routing patterns for asynchronous communication.',
    tech: ['Java', 'Spring Boot', 'RabbitMQ', 'AMQP', 'Docker'],
    github: 'https://github.com/Rahul-vemulapally/RabbitMQDemoApp',
    highlights: ['Message Queues', 'Async Processing', 'Pub/Sub Pattern'],
  },
]

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="projects" className="py-20 bg-dark/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            A collection of projects showcasing distributed systems, microservices architecture,
            and cloud-native development
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-darker/50 rounded-xl border border-gray-800 hover:border-primary/50 transition-all duration-300 overflow-hidden flex flex-col"
            >
              {/* Project Header */}
              <div className="p-6 flex-grow">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <FaGithub className="text-2xl text-primary" />
                  </div>
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-gray-400 hover:text-primary transition-colors"
                    whileHover={{ scale: 1.1 }}
                  >
                    <FaExternalLinkAlt />
                  </motion.a>
                </div>

                <h3 className="text-xl font-semibold text-gray-200 mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Highlights */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="px-2 py-1 text-xs bg-secondary/10 text-secondary rounded"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tech Stack Footer */}
              <div className="px-6 py-4 bg-dark/50 border-t border-gray-800">
                <div className="flex flex-wrap gap-2">
                  {project.tech.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs text-gray-400 bg-gray-800/50 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 4 && (
                    <span className="px-2 py-1 text-xs text-gray-500">
                      +{project.tech.length - 4} more
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/Rahul-vemulapally"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-primary rounded-lg font-medium hover:bg-primary/10 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaGithub />
            View All Projects on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
