"use client";

import { motion } from "framer-motion";
import styles from "./components.module.css";
import Link from "next/link";
import { ArrowUpRight, GraduationCap, MessagesSquare, ShoppingBag } from "lucide-react";

const projects = [
  {
    title: "Subscription-Based E-Learning Ecosystem",
    category: "EdTech Solution",
    Icon: GraduationCap,
    challenge: "Building a mobile learning platform requiring high-fidelity video distribution, secure payment handling, and offline usability.",
    delivery: "Implemented an automated subscription billing pipeline, custom native audio/video focus configurations for mobile operating systems, and advanced local database caching strategies to ensure a seamless offline-first experience.",
    tags: ["Flutter", "Hive", "Payments", "Video Streaming"]
  },
  {
    title: "Real-Time Communication & Messaging Platform",
    category: "Enterprise Communication",
    Icon: MessagesSquare,
    challenge: "Developing a low-latency, real-time messaging environment capable of operating reliably under unstable network conditions.",
    delivery: "Designed a high-throughput synchronization engine using advanced state management architectures, paired with encrypted local storage layers and background push-notification delivery frameworks.",
    tags: ["WebSockets", "State Management", "Encryption", "Push Notifications"]
  },
  {
    title: "High-Performance Retail Storefronts",
    category: "Digital Commerce",
    Icon: ShoppingBag,
    challenge: "Launching an asynchronous mobile commerce application with absolute state tracking across cart management and checkout funnels.",
    delivery: "Built a modular frontend integrated with complex enterprise REST APIs, introducing automated token-refresh mechanics, bulletproof error handling, and flawless cross-platform performance.",
    tags: ["REST APIs", "E-Commerce", "Cross-Platform", "Token Mechanics"]
  }
];

export default function ProjectsSection() {
  return (
    <section id="solutions" className={styles.projectsSection}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={styles.sectionTitle}
          >
            Proven Solutions
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className={styles.sectionSubtitle}
          >
            Showcasing the digital experiences and enterprise architectures we&apos;ve brought to life.
          </motion.p>
        </div>
        
        <div className={styles.projectsGrid}>
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.5 }}
              data-spotlight
              className={styles.projectCard}
            >
              <div className={styles.projectImageBlock}>
                <project.Icon size={56} strokeWidth={1.25} className={styles.projectIcon} aria-hidden="true" />
              </div>

              <div className={styles.projectContent}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <span className={styles.projectPill}>{project.category}</span>
                
                <p className={styles.projectDesc}>{project.challenge} {project.delivery}</p>
                
                <ul className={styles.projectTags}>
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>

                <Link href="#contact" className={styles.projectBtn}>
                  Discuss a similar project <ArrowUpRight size={18} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
