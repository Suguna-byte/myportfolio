"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronDown } from "lucide-react"
import Image from "next/image"
import { DoodlesPattern } from "@/components/doodles-pattern"

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center py-20 p-10 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-background">
        <div className="absolute inset-0 text-foreground/15 blur-sm">
          <DoodlesPattern />
        </div>
        {/* Strong overlay for better readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-background/80 via-background/90 to-background/80 backdrop-blur-sm" />
      </div>

      <div className="section-container relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between lg:gap-8 bg-background/50 backdrop-blur-lg rounded-2xl shadow-2xl p-8 md:p-12 border border-border/50">
          {/* Text Content - Left Side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 lg:pr-8"
          >
            <div className="space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-accent/20 text-accent-foreground text-sm font-medium">
                <span className="relative flex h-2 w-2 mr-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                </span>
                <span>Open to full-time roles · 15 days notice</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                Hi, I'm <span className="text-foreground">Suguna P J</span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
                Full Stack Developer with 1.5 years of experience building production web apps and AI-powered tools with
                React.js, Next.js, Django, FastAPI and PostgreSQL, plus LLM and RAG applications. I turn chai and code into
                delightfully interactive products. When I'm not busy debugging reality, I'm
                behind the camera or blogging about life's odd little moments—because storytelling isn't just for
                scripts.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-4 lg:justify-start justify-center pt-2">
                <Button
                  size="lg"
                  className="rounded-full"
                  onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
                >
                  View my work
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-full bg-transparent"
                  onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Ping me
                </Button>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <div className="flex -space-x-2">
                  {["React", "Django", "AI"].map((tech, i) => (
                    <div
                      key={tech}
                      className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-mono text-primary border border-primary/30"
                      style={{ zIndex: 3 - i }}
                    >
                      {tech === "AI" ? "AI" : tech.charAt(0)}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">React · Next.js · Django · LLM & RAG apps</p>
              </div>
            </div>
          </motion.div>

          {/* Image - Right Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="flex-1 flex justify-center"
          >
            <div className="relative">
              {/* Decorative circles around profile */}
              <div className="absolute -z-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
              <div className="absolute -z-10 w-48 h-48 bg-secondary/10 rounded-full blur-xl -right-12 -bottom-10"></div>

              {/* Profile image with blob shape */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 overflow-hidden blob-shape border-4 border-background shadow-xl">
                <Image src="/me3.png" alt="Suguna P J" fill className="object-cover" />
              </div>

              {/* Floating accent elements */}
              <div className="absolute -right-6 top-1/4 w-16 h-16 bg-accent rounded-2xl rotate-12 animate-float opacity-80"></div>
              <div
                className="absolute -left-8 bottom-10 w-12 h-12 bg-primary rounded-full animate-float opacity-80"
                style={{ animationDelay: "1s" }}
              ></div>
              <div
                className="absolute right-12 -bottom-6 w-10 h-10 bg-secondary rounded-lg rotate-45 animate-float opacity-80"
                style={{ animationDelay: "2s" }}
              ></div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-10 left-0 right-0 flex justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="animate-bounce"
        >
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={() => document.querySelector("#skills")?.scrollIntoView({ behavior: "smooth" })}
          >
            <ChevronDown className="h-6 w-6" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
