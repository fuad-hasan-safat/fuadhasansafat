"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code,
  Database,
  Globe,
  ArrowRight,
  Download,
  Sparkles,
  Menu,
  X,
  ChevronDown,
  Star,
  Award,
  Users,
  Coffee,
} from "lucide-react"

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("about")
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = (window.scrollY / totalHeight) * 100
      setScrollProgress(progress)
    }

    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  useEffect(() => {
    const sections = ["about", "projects", "skills", "contact"]
    const observers: IntersectionObserver[] = []

    sections.forEach((sectionId) => {
      const element = document.getElementById(sectionId)
      if (element) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setActiveSection(sectionId)
              }
            })
          },
          {
            threshold: 0.3, // Section becomes active when 30% is visible
            rootMargin: "-20% 0px -20% 0px", // Adjust when section becomes active
          },
        )
        observer.observe(element)
        observers.push(observer)
      }
    })

    return () => {
      observers.forEach((observer) => observer.disconnect())
    }
  }, [])

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with React, Node.js, and PostgreSQL",
      technologies: ["React", "Node.js", "PostgreSQL", "Stripe", "Docker"],
      github: "https://github.com",
      live: "https://demo.com",
      image: "/modern-ecommerce-dashboard.png",
      stats: { users: "10K+", revenue: "$2M+" },
    },
    {
      title: "Task Management App",
      description: "Real-time collaborative task management with TypeScript and Socket.io",
      technologies: ["TypeScript", "Next.js", "Socket.io", "MongoDB", "Tailwind"],
      github: "https://github.com",
      live: "https://demo.com",
      image: "/collaborative-task-management-interface.png",
      stats: { teams: "500+", tasks: "50K+" },
    },
    {
      title: "Data Analytics Dashboard",
      description: "Interactive dashboard for data visualization and analytics",
      technologies: ["Python", "Django", "D3.js", "Redis", "AWS"],
      github: "https://github.com",
      live: "https://demo.com",
      image: "/data-analytics-dashboard.png",
      stats: { insights: "1M+", accuracy: "99%" },
    },
  ]

  const skills = [
    { name: "JavaScript/TypeScript", level: 95, icon: Code },
    { name: "React/Next.js", level: 90, icon: Globe },
    { name: "Node.js", level: 85, icon: Database },
    { name: "Python", level: 80, icon: Code },
    { name: "Database Design", level: 85, icon: Database },
    { name: "Cloud Services", level: 75, icon: Globe },
  ]

  const achievements = [
    { icon: Award, number: "25+", label: "Projects Completed" },
    { icon: Users, number: "20+", label: "Happy Clients" },
    { icon: Star, number: "5.0", label: "Average Rating" },
    { icon: Coffee, number: "1000+", label: "Cups of Coffee" },
  ]

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false) // Close mobile menu when navigating
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
  }

  const diff = ((d = new Date()) => `${d.getFullYear() - 2024 - (d.getMonth() < 1 ? 1 : 0)}.${(d.getMonth() - 1 + 12) % 12}`)();

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <nav className="fixed top-0 w-full bg-[#3E5F44]/95 backdrop-blur-md border-b border-[#5E936C]/20 z-50">
        {/* Scroll progress bar */}
        <div
          className="h-1 bg-gradient-to-r from-[#93DA97] to-[#5E936C] transition-all duration-300"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="font-bold text-xl text-[#E8FFD7] flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#93DA97] to-[#5E936C] rounded-lg flex items-center justify-center">
                <Code className="w-4 h-4 text-[#3E5F44]" />
              </div>
              Fuad Hasan
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {["about", "projects", "skills", "contact"].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize transition-all duration-300 relative px-3 py-2 rounded-lg text-base font-medium ${activeSection === section
                      ? "text-[#E8FFD7] font-semibold bg-[#93DA97]/10"
                      : "text-[#E8FFD7]/90 hover:text-[#E8FFD7] hover:bg-[#93DA97]/5"
                    }`}
                >
                  {section}
                  {activeSection === section && (
                    <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-[#93DA97] to-[#5E936C] rounded-full" />
                  )}
                </button>
              ))}
            </div>

            {/* Mobile menu button */}
            <button className="md:hidden text-[#E8FFD7] p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-[#3E5F44]/95 backdrop-blur-md border-t border-[#5E936C]/20 py-4">
              {["about", "projects", "skills", "contact"].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block w-full text-left px-4 py-3 text-[#E8FFD7] hover:text-[#E8FFD7] hover:bg-[#93DA97]/10 capitalize transition-colors text-base font-medium"
                >
                  {section}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      <section id="about" className="relative min-h-screen flex items-center overflow-hidden">
        {/* Enhanced animated background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#3E5F44] via-[#5E936C] to-[#3E5F44]">
          {/* Floating geometric shapes with improved animations */}
          <div className="absolute inset-0">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute animate-float"
                style={{
                  left: `${15 + i * 12}%`,
                  top: `${8 + i * 10}%`,
                  transform: `translate(${mousePosition.x * 0.008 * (i + 1)}px, ${mousePosition.y * 0.008 * (i + 1)}px)`,
                  transition: "transform 0.2s ease-out",
                  animationDelay: `${i * 0.5}s`,
                }}
              >
                <div
                  className={`w-${6 + i * 3} h-${6 + i * 3} bg-gradient-to-br from-[#93DA97]/20 to-[#E8FFD7]/10 rounded-full blur-sm`}
                  style={{
                    width: `${24 + i * 8}px`,
                    height: `${24 + i * 8}px`,
                  }}
                />
              </div>
            ))}
          </div>

          {/* Enhanced grid pattern */}
          <div className="absolute inset-0 opacity-5">
            <div
              className="w-full h-full"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgba(147, 218, 151, 0.3) 1px, transparent 0)`,
                backgroundSize: "40px 40px",
              }}
            />
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen py-20">
            {/* Enhanced left column */}
            <div className="space-y-8 animate-fade-in-up">
              <div className="space-y-6">
                {/* Status badge with pulse animation */}
                <div className="flex items-center gap-3 mb-8">
                  <div className="flex items-center gap-3 px-6 py-3 bg-[#93DA97]/20 rounded-full border border-[#93DA97]/30 backdrop-blur-sm">
                    <div className="w-2 h-2 bg-[#93DA97] rounded-full animate-pulse" />
                    <Sparkles className="w-4 h-4 text-[#93DA97]" />
                    <span className="text-[#E8FFD7] text-base font-semibold">Available for new opportunities</span>
                  </div>
                </div>

                {/* Enhanced typography with better spacing */}
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-[#E8FFD7] leading-none tracking-tight text-balance">
                  Fuad
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#93DA97] via-[#E8FFD7] to-[#93DA97] animate-gradient">
                    Hasan
                  </span>
                </h1>

                <div className="space-y-4">
                  <p className="text-2xl md:text-3xl font-bold text-[#93DA97] leading-tight text-balance">
                    Full-Stack Software Engineer
                  </p>
                  <p className="text-lg md:text-xl text-[#E8FFD7] max-w-lg leading-relaxed text-pretty">
                    Crafting innovative digital experiences with cutting-edge technologies.
                    <span className="text-[#93DA97] font-semibold">
                      {" "}
                      Transforming complex problems into elegant, scalable solutions.
                    </span>
                  </p>
                </div>
              </div>

              {/* Enhanced CTA buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-[#93DA97] hover:bg-[#5E936C] text-[#3E5F44] font-semibold px-8 py-6 text-lg group shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                  onClick={() => scrollToSection("contact")}
                >
                  Let's Work Together
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-[#93DA97] text-[#93DA97] hover:bg-[#93DA97] hover:text-[#3E5F44] px-8 py-6 text-lg bg-transparent backdrop-blur-sm hover:scale-110 transition-all duration-300"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Download Resume
                </Button>
              </div>

              {/* Enhanced social links */}
              <div className="flex items-center gap-6 pt-8">
                <span className="text-[#E8FFD7]/80 text-base font-medium">Connect with me:</span>
                <div className="flex gap-4">
                  {[
                    { icon: Github, href: "#", label: "GitHub" },
                    { icon: Linkedin, href: "#", label: "LinkedIn" },
                    { icon: Mail, href: "#", label: "Email" },
                  ].map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      aria-label={social.label}
                      className="w-12 h-12 bg-[#5E936C]/30 hover:bg-[#93DA97] border border-[#5E936C] hover:border-[#93DA97] rounded-xl flex items-center justify-center text-[#E8FFD7] hover:text-[#3E5F44] transition-all duration-300 hover:scale-110 hover:rotate-6"
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Enhanced right column with stats */}
            <div className="relative animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <div className="relative w-full max-w-lg mx-auto">
                {/* Main enhanced card */}
                <div className="relative bg-[#E8FFD7]/10 backdrop-blur-md border border-[#93DA97]/30 rounded-3xl p-8 hover:scale-105 transition-all duration-500 shadow-2xl">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="w-16 h-16 bg-gradient-to-br from-[#93DA97] to-[#5E936C] rounded-2xl flex items-center justify-center shadow-lg">
                        <Code className="w-8 h-8 text-[#3E5F44]" />
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-bold text-[#E8FFD7]">{ diff }+</div>
                        <div className="text-[#c7cfc7] text-sm font-medium">Years Experience</div>
                      </div>
                    </div>

                    {/* Enhanced feature list */}
                    <div className="space-y-4">
                      {["25+ Projects Completed", "Full-Stack Expertise", "Modern Tech Stack"].map((feature, index) => (
                        <div key={index} className="flex items-center gap-3 group">
                          <div
                            className="w-2 h-2 bg-[#93DA97] rounded-full animate-pulse group-hover:scale-150 transition-transform"
                            style={{ animationDelay: `${index * 0.5}s` }}
                          />
                          <span className="text-[#E8FFD7] group-hover:text-[#93DA97] transition-colors text-base font-medium">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Enhanced tech badges */}
                    <div className="pt-4 border-t border-[#5E936C]/30">
                      <div className="flex flex-wrap gap-2">
                        {["React", "Next.js", "TypeScript", "Node.js"].map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-[#5E936C]/30 hover:bg-[#93DA97]/30 text-[#E8FFD7] text-sm font-medium rounded-full border border-[#5E936C]/50 hover:border-[#93DA97]/50 transition-all duration-300 cursor-default hover:scale-105"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Enhanced floating elements */}
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-[#93DA97]/20 to-[#5E936C]/10 rounded-full blur-2xl animate-pulse" />
                <div
                  className="absolute -bottom-8 -left-8 w-40 h-40 bg-gradient-to-br from-[#5E936C]/20 to-[#3E5F44]/10 rounded-full blur-2xl animate-pulse"
                  style={{ animationDelay: "1s" }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer"
          onClick={() => scrollToSection("projects")}
        >
          <div className="w-6 h-10 border-2 border-[#93DA97] rounded-full flex justify-center hover:border-[#E8FFD7] transition-colors">
            <div className="w-1 h-3 bg-[#93DA97] rounded-full mt-2 animate-pulse" />
          </div>
          <ChevronDown className="w-4 h-4 text-[#93DA97] mx-auto mt-2" />
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-[#3E5F44]/10 to-[#5E936C]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#93DA97] to-[#5E936C] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <achievement.icon className="w-8 h-8 text-[#3E5F44]" />
                </div>
                <div className="text-3xl font-bold text-[#3E5F44] mb-2">{achievement.number}</div>
                <div className="text-[#5E936C] text-base font-semibold">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#3E5F44] mb-4 text-balance">Featured Projects</h2>
            <p className="text-xl text-[#5E936C] max-w-2xl mx-auto leading-relaxed text-pretty">
              Showcasing innovative solutions that drive real business impact
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-500 hover:scale-105 border-[#5E936C]/20 hover:border-[#93DA97]/50 bg-card/50 backdrop-blur-sm overflow-hidden"
              >
                {/* Project image */}
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3E5F44]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Stats overlay */}
                  <div className="absolute top-4 right-4 flex gap-2">
                    {Object.entries(project.stats).map(([key, value]) => (
                      <span
                        key={key}
                        className="px-2 py-1 bg-[#93DA97]/90 text-[#3E5F44] text-xs font-semibold rounded-full"
                      >
                        {value}
                      </span>
                    ))}
                  </div>
                </div>

                <CardHeader>
                  <CardTitle className="flex items-center justify-between text-[#3E5F44] group-hover:text-[#5E936C] transition-colors text-xl font-bold">
                    {project.title}
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="sm" className="hover:bg-[#93DA97]/20 hover:text-[#3E5F44]">
                        <Github className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="hover:bg-[#93DA97]/20 hover:text-[#3E5F44]">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardTitle>
                  <CardDescription className="text-[#5E936C] text-base leading-relaxed">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="bg-[#93DA97]/20 text-[#3E5F44] hover:bg-[#93DA97]/30 transition-colors text-sm font-medium"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#E8FFD7]/20 to-background">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#3E5F44] mb-4 text-balance">Technical Skills</h2>
            <p className="text-xl text-[#5E936C] max-w-2xl mx-auto leading-relaxed text-pretty">
              Expertise across the full technology stack
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="space-y-4 p-6 bg-card/50 backdrop-blur-sm rounded-2xl border border-[#5E936C]/20 hover:border-[#93DA97]/50 transition-all duration-300 hover:scale-105"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#93DA97] to-[#5E936C] rounded-lg flex items-center justify-center">
                      <skill.icon className="w-5 h-5 text-[#3E5F44]" />
                    </div>
                    <span className="font-semibold text-[#3E5F44] text-lg">{skill.name}</span>
                  </div>
                  <span className="text-[#5E936C] font-bold text-lg">{skill.level}%</span>
                </div>
                <div className="relative">
                  <Progress value={skill.level} className="h-3 bg-[#E8FFD7]/50" />
                  <div
                    className="absolute top-0 left-0 h-3 bg-gradient-to-r from-[#93DA97] to-[#5E936C] rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced services section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#3E5F44] to-[#5E936C]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#E8FFD7] mb-4 text-balance">What I Do</h2>
            <p className="text-xl text-[#93DA97] max-w-2xl mx-auto leading-relaxed text-pretty">
              Specialized in creating end-to-end digital solutions that drive business growth
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Code,
                title: "Frontend Development",
                description:
                  "Creating responsive, interactive user interfaces with React, Next.js, and modern CSS frameworks.",
                color: "from-[#93DA97] to-[#5E936C]",
                features: ["Responsive Design", "Performance Optimization", "Modern Frameworks"],
              },
              {
                icon: Database,
                title: "Backend Development",
                description:
                  "Building scalable APIs and server-side applications with Node.js, Python, and cloud technologies.",
                color: "from-[#5E936C] to-[#3E5F44]",
                features: ["RESTful APIs", "Database Design", "Cloud Integration"],
              },
              {
                icon: Globe,
                title: "Full-Stack Solutions",
                description:
                  "End-to-end application development from concept to deployment with modern DevOps practices.",
                color: "from-[#E8FFD7] to-[#93DA97]",
                features: ["Complete Solutions", "DevOps", "Scalable Architecture"],
              },
            ].map((service, index) => (
              <Card
                key={index}
                className="group bg-card/10 backdrop-blur-md border-[#5E936C]/30 hover:border-[#93DA97]/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <CardHeader className="text-center pb-4">
                  <div
                    className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-br ${service.color} rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                  >
                    <service.icon className="h-10 w-10 text-[#3E5F44]" />
                  </div>
                  <CardTitle className="text-[#E8FFD7] text-2xl mb-4 font-bold text-balance">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-[#93DA97] text-center leading-relaxed text-base text-pretty">
                    {service.description}
                  </p>

                  {/* Service features */}
                  <div className="space-y-2 pt-4 border-t border-[#5E936C]/30">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-[#93DA97] rounded-full" />
                        <span className="text-[#E8FFD7] text-base font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-[#E8FFD7]/20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-[#3E5F44] mb-6 text-balance">Let's Work Together</h2>
            <p className="text-xl text-[#5E936C] mb-8 max-w-2xl mx-auto leading-relaxed text-pretty">
              I'm always interested in new opportunities and exciting projects. Let's discuss how we can bring your
              ideas to life and create something amazing together.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-12">
            <Button
              size="lg"
              className="bg-[#93DA97] hover:bg-[#93DA97]/90 text-[#3E5F44] font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <Mail className="mr-3 h-5 w-5" />
              alex@example.com
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-[#5E936C] text-[#5E936C] hover:bg-[#5E936C] hover:text-[#E8FFD7] px-8 py-6 text-lg hover:scale-105 transition-all duration-300 bg-transparent"
            >
              <Linkedin className="mr-3 h-5 w-5" />
              LinkedIn
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-[#5E936C] text-[#5E936C] hover:bg-[#5E936C] hover:text-[#E8FFD7] px-8 py-6 text-lg hover:scale-105 transition-all duration-300 bg-transparent"
            >
              <Github className="mr-3 h-5 w-5" />
              GitHub
            </Button>
          </div>

          {/* Call to action */}
          <div className="bg-gradient-to-r from-[#3E5F44] to-[#5E936C] rounded-3xl p-8 text-center">
            <h3 className="text-2xl font-bold text-[#E8FFD7] mb-4 text-balance">Ready to Start Your Project?</h3>
            <p className="text-[#93DA97] mb-6 text-lg leading-relaxed text-pretty">
              Let's turn your vision into reality with cutting-edge technology and innovative solutions.
            </p>
            <Button
              size="lg"
              className="bg-[#93DA97] hover:bg-[#93DA97]/90 text-[#3E5F44] font-semibold px-8 py-4 text-lg hover:scale-105 transition-all duration-300"
              onClick={() => (window.location.href = "mailto:alex@example.com")}
            >
              Get In Touch
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Enhanced footer */}
      <footer className="bg-[#3E5F44] border-t border-[#5E936C]/30 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4">
            <div className="flex justify-center items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-[#93DA97] to-[#5E936C] rounded-lg flex items-center justify-center">
                <Code className="w-4 h-4 text-[#3E5F44]" />
              </div>
              <span className="font-bold text-xl text-[#E8FFD7]">Alex Johnson</span>
            </div>
            <p className="text-[#93DA97] text-lg font-medium">
              © 2024 Alex Johnson. Built with Next.js, TypeScript, and Tailwind CSS.
            </p>
            <p className="text-[#E8FFD7]/80 text-base">Crafted with ❤️ and lots of ☕</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
