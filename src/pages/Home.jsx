import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FolderGit2, FileText, Mail, ArrowDown, Copy, Check } from 'lucide-react'
import { useActiveSection } from '../context/ActiveSectionContext'
import "../CSS/Home.css"
import '../index.css' 


// 🖼️ Import Assets
import githubLogo from '../../public/github.png'
import linkedinLogo from '../../public/linkedin.png'
import gmailLogo from '../../public/gmail.png'
import whatsappLogo from '../../public/whatsapp.png'
import instagramLogo from '../../public/insta.png'
import facebookLogo from '../../public/facebook.png'
import leetcodeLogo from '../../public/LeetCode.png'
export default function Home() {
  const { scrollToSection } = useActiveSection()
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('narendraraghuwanshi8192@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const focusAreas = [
    'Full-Stack MERN',
    'Applied AI & GenAI',
    'Modern JavaScript',
    'DSA & Problem Solving',
    'Computer Vision',
    'Open Source Contributor',
  ]

  const quickLinks = [
    //{ img: githubLogo, title: 'GitHub', link: 'https://github.com/narendra0111' },
    { img: linkedinLogo, title: 'LinkedIn', link: 'https://www.linkedin.com/in/narendra0011/' },
    { img: gmailLogo, title: 'Email', link: 'mailto:narendraraghuwanshi8192@gmail.com' },
    //{ img: whatsappLogo, title: 'WhatsApp', link: 'https://wa.me/+917000547123' },
    { img: instagramLogo, title: 'Instagram', link: 'https://www.instagram.com/narendra_raghu1c_01/' },
    { img: facebookLogo, title: 'Facebook', link: 'https://www.facebook.com/narendra.raghuwanshi.7370' },
    //{ img: leetcodeLogo, title: 'Leetcode', link: 'https://leetcode.com/u/narendraraghuw/' }
  ]

  return (
    <section className="home-section" id="home">
      {/* Typing Effect Styles */}
      <style>
        {`
          @keyframes typing { from { width: 0; } to { width: 100%; } }
          @keyframes blink { 50% { border-color: transparent; } }
        `}
      </style>

      {/* Top Section: Photo + Info */}
      <div className="home-top">
        {/* Left: Glowing Photo */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="photo-container"
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="photo-ring"
          />
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="photo-frame"
          >
            <motion.img
              src="/NewPhoto.jpeg"
              alt="Narendra Raghuwanshi"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="profile-photo"
            />
          </motion.div>
        </motion.div>

        {/* Right: Info Section */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="home-info"
        >
          {/* Availability Status Badge */}
          <motion.div
            className="status-badge"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="status-dot"></span>
            <span>Available for Opportunities • 2025/2026</span>
          </motion.div>

          <h1 className="home-title">
            Hi, I’m{' '}
            <motion.span
              animate={{ backgroundPositionX: ['0%', '200%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              className="home-name"
            >
              Narendra Raghuwanshi
            </motion.span>
          </h1>

          {/* Typing Animated Text */}
          <p className="typing-effect">
            MERN Stack Developer | Software Developer | Tech Explorer
          </p>

          {/* Focus Area Tags */}
          <motion.div className="profession-tags">
            {focusAreas.map((role, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -2 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="profession-tag"
              >
                <span className="tag-dot"></span>
                <span>{role}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Info Cards */}
          <motion.div className="info-cards">
            <motion.div
              whileHover={{ y: -4, scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 250 }}
              className="info-card"
            >
              <strong>📍 Location</strong>
              <p>Indore, Madhya Pradesh, India</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -4, scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 250 }}
              className="info-card clickable"
              onClick={handleCopyEmail}
              title="Click to copy email address"
            >
              <strong>📧 Contact</strong>
              <p style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                <span>narendraraghuwanshi8192@gmail.com</span>
                {copied ? (
                  <Check size={14} color="#00ff88" strokeWidth={2.5} />
                ) : (
                  <Copy size={13} style={{ opacity: 0.7 }} />
                )}
              </p>
            </motion.div>
          </motion.div>

          {/* Primary CTA Buttons */}
          <motion.div
            className="hero-cta-group"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <button
              type="button"
              onClick={() => scrollToSection("projects")}
              className="hero-btn primary"
            >
              <FolderGit2 size={16} />
              <span>View Projects</span>
              <ArrowDown size={14} />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("resume")}
              className="hero-btn secondary"
            >
              <FileText size={16} />
              <span>Resume</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="hero-btn secondary"
            >
              <Mail size={16} />
              <span>Get in Touch</span>
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Links Container */}
<div className="bottom-links">

  {/* Connect with me */}
  <motion.div className="quick-links">
    <h2 className="quick-links-title">Connect with me</h2>
    <div className="quick-links-list">
      {quickLinks.map((item, i) => (
        <motion.a
          key={i}
          href={item.link}
          title={item.title}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.15, rotate: 5 }}
        >
          <motion.img
            src={item.img}
            alt={item.title}
            className="quick-link-img"
          />
        </motion.a>
      ))}
    </div>
  </motion.div>

  {/* See what I'm doing */}
  <motion.div className="quick-links">
    <h2 className="quick-links-title">See what I’m doing</h2>
    <div className="quick-links-list">
      <motion.a
        href="https://github.com/narendra0111"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.15, rotate: -5 }}
      >
        <motion.img
          src="/github.png"
          alt="GitHub"
          className="quick-link-img"
        />
      </motion.a>

      <motion.a
        href="https://leetcode.com/u/narendraraghuw/"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.15, rotate: -5 }}
      >
        <motion.img
          src="/LeetCode.png"
          alt="LeetCode"
          className="quick-link-img"
        />
      </motion.a>
    </div>
  </motion.div>

</div>





    </section>
  )
}
