import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'
import "../CSS/projects.css"

const CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full-Stack / MERN' },
  { id: 'frontend', label: 'Frontend & Tools' },
]

const PROJECTS = [
  {
    title: 'AI-Habit-Tracker',
    desc: 'AI Habit Tracker is a full-stack MERN application that helps users build and maintain positive habits through smart tracking and AI-powered insights. Integrated with Google Gemini AI, it provides personalized habit suggestions, weekly progress reports, and recovery plans to improve consistency.',
    ss: '/AI-habit-tracker.png',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Gemini AI'],
    live: 'https://ai-habit-tracker-eta.vercel.app/',
    code: 'https://github.com/narendra0111/AI-Habit-Tracker',
    category: 'fullstack',
  },
  {
    title: 'Team-Task-Manager',
    desc: 'Team Task Manager is a full-stack MERN application that helps teams organize projects, assign tasks, track progress, and collaborate efficiently through a clean and user-friendly interface.',
    ss: '/Team.png',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    live: 'https://team-task-manager-production-e535.up.railway.app/',
    code: 'https://github.com/narendra0111/Team-Task-Manager',
    category: 'fullstack',
  },
  {
    title: 'Food-Delivery',
    desc: 'A React + Redux based food delivery website with category filters, cart management, and order summary.',
    ss: '/food.png',
    tech: ['React', 'Redux', 'Tailwind CSS'],
    live: 'https://food-delivery-psi-sage.vercel.app/',
    code: 'https://github.com/narendra0111/Food-Delivery',
    category: 'frontend',
  },
  {
    title: 'LeetMetric',
    desc: 'A simple web app to view your or others’ LeetCode scores using their User ID. Quickly fetch and display competitive programming stats in a clean interface.',
    ss: '/leetmatric.png',
    tech: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://leetmetric-psi.vercel.app/',
    code: 'https://github.com/narendra0111/LeetMetric.git',
    category: 'frontend',
  },
  {
    title: 'Blood-Doner-Search',
    desc: 'A simple user authentication system for donors, featuring registration and login functionality.',
    ss: '/blood.png',
    tech: ['React', 'Express.js', 'Node.js', 'MongoDB'],
    live: '#',
    code: 'https://github.com/narendra0111/Blood-Doner-Search.git',
    category: 'fullstack',
  },
  {
    title: 'QuizMaster',
    desc: 'A dynamic quiz web app built with HTML, CSS, and JavaScript. It supports both a local question bank and live quizzes fetched from external APIs (like History and Cricket quizzes).',
    ss: '/quiz.png',
    tech: ['HTML', 'Tailwind CSS', 'JavaScript'],
    live: 'https://quizmaster-iota-blue.vercel.app/',
    code: 'https://github.com/narendra0111/QuizMaster.git',
    category: 'frontend',
  },
  {
    title: 'MyToDo-List-React',
    desc: 'A modern and responsive To-Do List built with React and Vite. Includes task completion, auto-scroll, delete, and localStorage persistence.',
    ss: '/todo.png',
    tech: ['Vite + React'],
    live: 'https://veryeasy-todo-list-react.vercel.app/',
    code: 'https://github.com/narendra0111/MyToDo-List-React.git',
    category: 'frontend',
  },
]

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory)

  return (
    <motion.section
      className="container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      id="projects"
    >
      <div className="card" style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 16, padding: 30 }}>
        <motion.h2
          className="text-4xl font-semibold text-cyan-400 mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          🚀 Projects
        </motion.h2>
        <p className="text-gray-400 mb-6">
          A collection of my major works — blending practical engineering and modern web development.
        </p>

        {/* Filter Tabs */}
        <div className="projects-filter-bar">
          {CATEGORIES.map((cat) => {
            const count =
              cat.id === 'all'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === cat.id).length
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
              >
                <span>{cat.label}</span>
                <span className="filter-count">{count}</span>
              </button>
            )
          })}
        </div>

        <div className="projects-grid" style={{ display: 'grid', gap: 24, gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((p) => (
              <motion.div
                key={p.title}
                layout
                className="project-card"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                whileHover={{ scale: 1.02 }}
                style={{
                  background: 'linear-gradient(145deg, rgba(20,20,20,0.9), rgba(10,10,10,0.9))',
                  border: '1px solid rgba(0,255,255,0.1)',
                  borderRadius: 16,
                  padding: 16,
                  overflow: 'hidden',
                  boxShadow: '0 0 20px rgba(0,255,255,0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <motion.div className="ss" whileHover={{ scale: 1.03 }} style={{ borderRadius: 12, overflow: 'hidden' }}>
                    <img
                      src={p.ss}
                      alt={p.title}
                      loading="lazy"
                      decoding="async"
                      style={{
                        width: '100%',
                        height: '200px',
                        objectFit: 'cover',
                        borderRadius: 12,
                      }}
                    />
                  </motion.div>

                  <div style={{ marginTop: 12 }}>
                    <h3 style={{ fontSize: 18, color: '#0ea5e9', marginBottom: 6 }}>{p.title}</h3>
                    <p style={{ fontSize: 14, color: '#bbb', marginBottom: 12, lineHeight: 1.6 }}>{p.desc}</p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
                      {p.tech.map((t) => (
                        <span
                          key={t}
                          style={{
                            background: 'rgba(0,255,255,0.05)',
                            border: '1px solid rgba(0,255,255,0.1)',
                            padding: '3px 8px',
                            borderRadius: 6,
                            fontSize: 12,
                            color: '#aaf',
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 12 }}>
                  <motion.a
                    href={p.code}
                    target="_blank"
                    rel="noreferrer"
                    className="btn"
                    whileHover={{ scale: 1.05 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 5,
                      background: 'rgba(255,255,255,0.05)',
                      color: '#0ea5e9',
                      padding: '6px 12px',
                      borderRadius: 8,
                      fontSize: 13,
                      border: '1px solid rgba(0,255,255,0.1)',
                      textDecoration: 'none',
                    }}
                  >
                    <Github size={14} /> Code
                  </motion.a>
                  {p.live && p.live !== '#' && (
                    <motion.a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      className="btn"
                      whileHover={{ scale: 1.05 }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 5,
                        background: 'linear-gradient(90deg, #06b6d4, #0891b2)',
                        color: '#fff',
                        padding: '6px 12px',
                        borderRadius: 8,
                        fontSize: 13,
                        textDecoration: 'none',
                      }}
                    >
                      <ExternalLink size={14} /> Live
                    </motion.a>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  )
}
