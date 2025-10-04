import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { 
  Code2, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Github, 
  Linkedin, 
  Mail, 
  Phone,
  MapPin,
  Download,
  ExternalLink,
  Star,
  Users,
  Calendar,
  Clock,
  Zap,
  Shield,
  Database,
  Cloud,
  Smartphone,
  Globe,
  Server,
  GitBranch,
  Terminal,
  Layers,
  Rocket,
  Target,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  MessageSquare,
  Heart,
  Coffee
} from 'lucide-react'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('about')
  const [isScrolled, setIsScrolled] = useState(false)
  const [typedText, setTypedText] = useState('')
  const [currentRole, setCurrentRole] = useState(0)

  const roles = [
    "Full-Stack Developer",
    "Cloud Architect", 
    "DevOps Engineer",
    "Software Engineer",
    "Tech Lead"
  ]

  // Typing animation effect
  useEffect(() => {
    const role = roles[currentRole]
    let index = 0
    const timer = setInterval(() => {
      if (index <= role.length) {
        setTypedText(role.slice(0, index))
        index++
      } else {
        setTimeout(() => {
          setCurrentRole((prev) => (prev + 1) % roles.length)
          setTypedText('')
        }, 2000)
        clearInterval(timer)
      }
    }, 100)

    return () => clearInterval(timer)
  }, [currentRole])

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const skills = {
    "Frontend": {
      technologies: ["React", "Vue.js", "Angular", "TypeScript", "Next.js", "Tailwind CSS"],
      level: 95,
      color: "bg-blue-500"
    },
    "Backend": {
      technologies: ["Node.js", "Python", "Java", "C#", "Go", "PHP"],
      level: 92,
      color: "bg-green-500"
    },
    "Database": {
      technologies: ["PostgreSQL", "MongoDB", "Redis", "MySQL", "Elasticsearch"],
      level: 88,
      color: "bg-purple-500"
    },
    "Cloud & DevOps": {
      technologies: ["AWS", "Azure", "Docker", "Kubernetes", "Terraform", "Jenkins"],
      level: 90,
      color: "bg-orange-500"
    },
    "Mobile": {
      technologies: ["React Native", "Flutter", "iOS", "Android"],
      level: 85,
      color: "bg-pink-500"
    }
  }

  const projects = [
    {
      id: 1,
      title: "Professional Referral Platform",
      description: "AI-powered professional networking platform with intelligent job matching, real-time messaging, and gamified reward system.",
      technologies: ["React", "Node.js", "PostgreSQL", "Redis", "AWS"],
      image: "/api/placeholder/400/250",
      github: "https://github.com/username/referral-platform",
      demo: "https://referral-platform.demo.com",
      status: "Production",
      metrics: {
        users: "10K+",
        uptime: "99.9%",
        performance: "A+"
      }
    },
    {
      id: 2,
      title: "Cybersecurity Certification Hub",
      description: "Comprehensive certification preparation platform with hands-on labs, AI-powered learning paths, and expert mentorship.",
      technologies: ["React", "Python", "FastAPI", "Docker", "Kubernetes"],
      image: "/api/placeholder/400/250",
      github: "https://github.com/username/cybersec-hub",
      demo: "https://cybersec-hub.demo.com",
      status: "Production",
      metrics: {
        users: "50K+",
        uptime: "99.8%",
        performance: "A+"
      }
    },
    {
      id: 3,
      title: "Developer Productivity Suite",
      description: "Comprehensive automation tools for code analysis, testing, and deployment with AI-powered insights and intelligent workflows.",
      technologies: ["Python", "React", "FastAPI", "Docker", "AI/ML"],
      image: "/api/placeholder/400/250",
      github: "https://github.com/username/dev-productivity-suite",
      demo: "https://dev-suite.demo.com",
      status: "Beta",
      metrics: {
        users: "5K+",
        uptime: "99.5%",
        performance: "A"
      }
    },
    {
      id: 4,
      title: "Advanced Cybersecurity Toolkit",
      description: "Professional-grade security assessment framework with automated penetration testing and compliance checking.",
      technologies: ["Python", "Docker", "Kubernetes", "Security Tools"],
      image: "/api/placeholder/400/250",
      github: "https://github.com/username/cybersec-toolkit",
      demo: "https://cybersec-toolkit.demo.com",
      status: "Production",
      metrics: {
        users: "2K+",
        uptime: "99.7%",
        performance: "A+"
      }
    }
  ]

  const experience = [
    {
      company: "Tech Innovation Corp",
      position: "Senior Full-Stack Engineer",
      duration: "2022 - Present",
      location: "San Francisco, CA",
      description: "Lead development of cloud-native applications serving 100K+ users. Architected microservices infrastructure reducing deployment time by 75%.",
      achievements: [
        "Reduced system latency by 60% through optimization",
        "Led team of 8 developers on critical projects",
        "Implemented CI/CD pipeline improving deployment frequency by 300%",
        "Mentored 15+ junior developers"
      ],
      technologies: ["React", "Node.js", "AWS", "Kubernetes", "PostgreSQL"]
    },
    {
      company: "Digital Solutions Inc",
      position: "Full-Stack Developer",
      duration: "2020 - 2022",
      location: "Austin, TX",
      description: "Developed and maintained multiple client applications with focus on performance and user experience. Collaborated with cross-functional teams.",
      achievements: [
        "Built 12+ production applications",
        "Improved application performance by 45%",
        "Implemented automated testing reducing bugs by 70%",
        "Contributed to open-source projects"
      ],
      technologies: ["Vue.js", "Python", "Django", "PostgreSQL", "Docker"]
    },
    {
      company: "StartupXYZ",
      position: "Junior Developer",
      duration: "2019 - 2020",
      location: "Remote",
      description: "Contributed to early-stage startup building innovative fintech solutions. Gained experience in rapid prototyping and agile development.",
      achievements: [
        "Developed MVP in 3 months",
        "Implemented payment processing system",
        "Built responsive web applications",
        "Participated in product strategy decisions"
      ],
      technologies: ["React", "Node.js", "MongoDB", "Stripe API"]
    }
  ]

  const certifications = [
    {
      name: "AWS Certified Solutions Architect",
      issuer: "Amazon Web Services",
      date: "2023",
      credentialId: "AWS-SA-2023-001",
      icon: <Cloud className="h-6 w-6" />
    },
    {
      name: "Certified Kubernetes Administrator",
      issuer: "Cloud Native Computing Foundation",
      date: "2023",
      credentialId: "CKA-2023-002",
      icon: <Server className="h-6 w-6" />
    },
    {
      name: "Google Cloud Professional Developer",
      issuer: "Google Cloud",
      date: "2022",
      credentialId: "GCP-PD-2022-003",
      icon: <Code2 className="h-6 w-6" />
    },
    {
      name: "Certified Ethical Hacker",
      issuer: "EC-Council",
      date: "2022",
      credentialId: "CEH-2022-004",
      icon: <Shield className="h-6 w-6" />
    }
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      position: "CTO, Tech Innovation Corp",
      content: "An exceptional developer who consistently delivers high-quality solutions. Their technical expertise and leadership skills make them invaluable to any team.",
      avatar: "/api/placeholder/60/60",
      rating: 5
    },
    {
      name: "Michael Chen",
      position: "Product Manager, Digital Solutions",
      content: "Outstanding problem-solving abilities and attention to detail. Always goes above and beyond to ensure project success and client satisfaction.",
      avatar: "/api/placeholder/60/60",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      position: "Lead Designer, StartupXYZ",
      content: "Excellent collaboration skills and deep understanding of both technical and business requirements. A pleasure to work with on complex projects.",
      avatar: "/api/placeholder/60/60",
      rating: 5
    }
  ]

  const achievements = [
    {
      title: "Open Source Contributor",
      description: "Contributed to 25+ open source projects with 500+ stars",
      icon: <Github className="h-8 w-8 text-gray-700" />,
      metric: "500+ ⭐"
    },
    {
      title: "Technical Speaker",
      description: "Presented at 10+ tech conferences and meetups",
      icon: <Users className="h-8 w-8 text-blue-600" />,
      metric: "10+ Talks"
    },
    {
      title: "Mentor & Educator",
      description: "Mentored 50+ developers and created educational content",
      icon: <GraduationCap className="h-8 w-8 text-green-600" />,
      metric: "50+ Mentees"
    },
    {
      title: "Innovation Award",
      description: "Recognized for outstanding technical innovation and leadership",
      icon: <Award className="h-8 w-8 text-yellow-600" />,
      metric: "2023 Winner"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                <Code2 className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                DevPortfolio
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => setActiveSection(item.toLowerCase())}
                  className={`transition-colors duration-200 ${
                    activeSection === item.toLowerCase()
                      ? 'text-blue-600 font-semibold'
                      : 'text-gray-600 hover:text-blue-600'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Github className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button size="sm" className="bg-gradient-to-r from-blue-600 to-purple-600">
                <Download className="h-4 w-4 mr-2" />
                Resume
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 p-1">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                <Code2 className="h-16 w-16 text-blue-600" />
              </div>
            </div>
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
              Professional Developer
            </h1>
            <div className="text-2xl text-gray-600 mb-6 h-8">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-semibold">
                {typedText}
                <span className="animate-pulse">|</span>
              </span>
            </div>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Passionate full-stack developer with 5+ years of experience building scalable, 
              high-performance applications. Specialized in modern web technologies, cloud architecture, 
              and leading development teams to deliver exceptional digital experiences.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">5+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">50+</div>
              <div className="text-gray-600">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">100K+</div>
              <div className="text-gray-600">Users Served</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">15+</div>
              <div className="text-gray-600">Technologies</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <MessageSquare className="mr-2 h-5 w-5" />
              Get In Touch
            </Button>
            <Button size="lg" variant="outline">
              <Briefcase className="mr-2 h-5 w-5" />
              View Projects
            </Button>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Technical Expertise</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive skill set spanning modern web technologies, cloud platforms, 
              and development methodologies with a focus on scalable, maintainable solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {Object.entries(skills).map(([category, data]) => (
              <Card key={category} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{category}</span>
                    <Badge variant="secondary">{data.level}%</Badge>
                  </CardTitle>
                  <Progress value={data.level} className="h-2" />
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {data.technologies.map((tech, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Achievements */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto mb-4 p-3 bg-gray-50 rounded-full w-fit">
                    {achievement.icon}
                  </div>
                  <CardTitle className="text-lg">{achievement.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-3">
                    {achievement.description}
                  </CardDescription>
                  <div className="text-2xl font-bold text-blue-600">
                    {achievement.metric}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Showcase of recent projects demonstrating expertise in full-stack development, 
              cloud architecture, and modern web technologies with real-world impact.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <Card key={project.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                  <div className="text-center">
                    <Rocket className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                    <div className="text-lg font-semibold text-gray-700">{project.title}</div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold">{project.title}</h3>
                    <Badge variant={project.status === 'Production' ? 'default' : 'secondary'}>
                      {project.status}
                    </Badge>
                  </div>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-4 p-3 bg-gray-50 rounded-lg">
                    <div className="text-center">
                      <div className="font-semibold text-blue-600">{project.metrics.users}</div>
                      <div className="text-xs text-gray-600">Users</div>
                    </div>
                    <div className="text-center">
                      <div className="font-semibold text-green-600">{project.metrics.uptime}</div>
                      <div className="text-xs text-gray-600">Uptime</div>
                    </div>
                    <div className="text-center">
                      <div className="font-semibold text-purple-600">{project.metrics.performance}</div>
                      <div className="text-xs text-gray-600">Performance</div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Github className="h-4 w-4 mr-2" />
                      Code
                    </Button>
                    <Button size="sm" className="flex-1">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Live Demo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Professional Experience</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Progressive career growth with increasing responsibilities and impact, 
              from junior developer to technical leadership roles.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {experience.map((exp, index) => (
              <div key={index} className="relative mb-12 last:mb-0">
                <div className="flex">
                  <div className="flex flex-col items-center mr-8">
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-full">
                      <Briefcase className="h-6 w-6 text-white" />
                    </div>
                    {index < experience.length - 1 && (
                      <div className="w-px h-24 bg-gradient-to-b from-blue-600 to-purple-600 mt-4"></div>
                    )}
                  </div>
                  <Card className="flex-1 hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                        <div>
                          <CardTitle className="text-xl">{exp.position}</CardTitle>
                          <CardDescription className="text-lg font-semibold text-blue-600">
                            {exp.company}
                          </CardDescription>
                        </div>
                        <div className="text-right mt-2 md:mt-0">
                          <div className="flex items-center text-gray-600 mb-1">
                            <Calendar className="h-4 w-4 mr-1" />
                            {exp.duration}
                          </div>
                          <div className="flex items-center text-gray-600">
                            <MapPin className="h-4 w-4 mr-1" />
                            {exp.location}
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-4">{exp.description}</p>
                      
                      <div className="mb-4">
                        <h4 className="font-semibold mb-2">Key Achievements:</h4>
                        <ul className="space-y-1">
                          {exp.achievements.map((achievement, achIndex) => (
                            <li key={achIndex} className="flex items-start">
                              <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-600">{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, techIndex) => (
                          <Badge key={techIndex} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Certifications & Education</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Continuous learning and professional development through industry-recognized 
              certifications and ongoing education in emerging technologies.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {certifications.map((cert, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto mb-4 p-3 bg-blue-50 rounded-full w-fit">
                    {cert.icon}
                  </div>
                  <CardTitle className="text-lg">{cert.name}</CardTitle>
                  <CardDescription>{cert.issuer}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-gray-600 mb-2">
                    Issued: {cert.date}
                  </div>
                  <div className="text-xs text-gray-500">
                    ID: {cert.credentialId}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Client Testimonials</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Feedback from colleagues, clients, and team members who have experienced 
              the quality of work and professional collaboration firsthand.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-gray-600 mb-4 italic">
                    "{testimonial.content}"
                  </blockquote>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mr-3">
                      <span className="text-white font-semibold">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">{testimonial.position}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Let's Work Together</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Ready to bring your ideas to life? Let's discuss how we can collaborate 
            to create exceptional digital experiences that drive results.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="bg-white/20 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Mail className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Email</h3>
              <p className="opacity-90">contact@professional-dev.com</p>
            </div>
            <div className="text-center">
              <div className="bg-white/20 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Phone className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Phone</h3>
              <p className="opacity-90">+1 (555) 123-4567</p>
            </div>
            <div className="text-center">
              <div className="bg-white/20 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <MapPin className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Location</h3>
              <p className="opacity-90">San Francisco, CA</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              <Mail className="mr-2 h-5 w-5" />
              Send Message
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                <Code2 className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold">Professional Developer</span>
            </div>
            <div className="flex items-center space-x-6">
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Github className="h-6 w-6" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Professional Developer Portfolio. Built with React & Tailwind CSS.</p>
            <div className="flex items-center justify-center mt-2 text-sm">
              <span>Made with</span>
              <Heart className="h-4 w-4 text-red-500 mx-1" />
              <span>and</span>
              <Coffee className="h-4 w-4 text-yellow-600 mx-1" />
              <span>by a passionate developer</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
