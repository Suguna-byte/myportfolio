"use client"

import { useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import {
  Code,
  Database,
  Server,
  Layout,
  Cloud,
  Figma,
  GitBranch,
  Globe,
  Smartphone,
  Cpu,
  LineChart,
  Shield,
  Sparkles,
} from "lucide-react"
import { DoodlesPattern } from "@/components/doodles-pattern"

const skills = [
  {
    id: "frontend",
    name: "Frontend",
    icon: <Layout />,
    description: "Building responsive, accessible and fast interfaces, from enterprise dashboards to client websites.",
    technologies: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "shadcn/ui", "Framer Motion", "Bootstrap", "HTML5 & CSS3", "Responsive / Mobile-first UI"],
  },
  {
    id: "backend",
    name: "Backend",
    icon: <Server />,
    description: "Designing REST APIs, auth flows and database-driven services for multi-module business applications.",
    technologies: ["Python", "Django", "Django REST Framework", "FastAPI", "REST API Design", "Node.js", "Express", "Flask", "Authentication & RBAC", "Razorpay Integration"],
  },
  {
    id: "genai",
    name: "GenAI & LLM",
    icon: <Sparkles />,
    description: "Building LLM-powered tools: RAG assistants over reports and document extraction pipelines.",
    technologies: ["Large Language Models (LLMs)", "Retrieval-Augmented Generation (RAG)", "LLM APIs", "Prompt Engineering", "Embeddings & Vector Search", "Document Extraction", "PDF Parsing & OCR", "NLP"],
  },
  {
    id: "database",
    name: "Database",
    icon: <Database />,
    description: "Designing schemas and queries for performance, data integrity and multi-tenant applications.",
    technologies: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "SQL Query Optimization", "Multi-tenant Data Modelling"],
  },
  {
    id: "devops",
    name: "DevOps & Tools",
    icon: <Cloud />,
    description: "Shipping and maintaining apps end to end, from local Docker setups to live deployments.",
    technologies: ["Git & GitHub", "Docker", "Linux (Ubuntu)", "Vercel", "Domain & DNS Setup", "Postman", "On-page SEO"],
  },
  {
    id: "ai",
    name: "ML & Data",
    icon: <Cpu />,
    description: "Training and evaluating machine learning models, including published research on biomarker discovery.",
    technologies: ["Scikit-learn", "TensorFlow", "Keras", "PyTorch", "Pandas", "NumPy", "D3.js", "BioPython"],
  },
  {
    id: "design",
    name: "Design",
    icon: <Figma />,
    description: "Designing user-centred interfaces and print collateral for Verve Studio clients.",
    technologies: ["UI/UX", "Figma", "Brochures & Posters", "Brand Collateral"],
  },
  {
    id: "coding",
    name: "Languages",
    icon: <Code />,
    description: "Languages I use day to day across the stack.",
    technologies: ["JavaScript", "TypeScript", "Python", "SQL", "C++"],
  },
]

export default function SkillsSection() {
  const [activeSkill, setActiveSkill] = useState("frontend")
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section id="skills" ref={ref} className="relative py-24 p-10 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-background">
        <div className="absolute inset-0 text-foreground/15 blur-sm">
          <DoodlesPattern />
        </div>
        {/* Strong overlay for better readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-background/80 via-background/90 to-background/80 backdrop-blur-sm" />
      </div>

      <div className="relative z-10 section-container px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-balance">Technical Skills</h2>
          <p className="section-subtitle mx-auto">
            My toolkit for creating digital experiences across the full development stack.
          </p>
        </motion.div>

        <div className="grid grid-cols-4 md:grid-cols-8 gap-4 mb-12">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="flex flex-col items-center"
            >
              <button
                onClick={() => setActiveSkill(skill.id)}
                className={`skill-icon group ${activeSkill === skill.id ? "skill-icon-active" : ""}`}
                aria-label={`View ${skill.name} skills`}
              >
                {skill.icon}
              </button>
              <span className="mt-2 text-xs font-medium text-center">{skill.name}</span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {skills.map((skill) => (
            <div key={skill.id} className={`${activeSkill === skill.id ? "block" : "hidden"}`}>
              <Card className="border border-border overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="p-2 bg-primary/10 rounded-lg mr-3 text-primary">{skill.icon}</div>
                    <div>
                      <h3 className="text-xl font-bold">{skill.name}</h3>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-6">{skill.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {skill.technologies.map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-accent/10 text-accent-foreground text-sm rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
