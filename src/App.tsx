import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  MapPin,
  Menu,
  X,
  Code,
  Cloud,
  Brain,
  Database,
  CheckCircle,
  GraduationCap,
  Award,
  ArrowRight,
} from 'lucide-react';
import './index.css';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <>
      {/* Navigation */}
      <nav className="nav">
        <div className="container nav-content">
          <a href="#" className="nav-logo">
            Pavan<span>.</span>
          </a>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#experience">Experience</a></li>
            <li><a href="#education">Education</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="mobile-nav open">
            <ul>
              <li><a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a></li>
              <li><a href="#skills" onClick={() => setMobileMenuOpen(false)}>Skills</a></li>
              <li><a href="#projects" onClick={() => setMobileMenuOpen(false)}>Projects</a></li>
              <li><a href="#experience" onClick={() => setMobileMenuOpen(false)}>Experience</a></li>
              <li><a href="#education" onClick={() => setMobileMenuOpen(false)}>Education</a></li>
              <li><a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a></li>
            </ul>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <motion.div
            className="hero-content"
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            <div>
              <motion.div className="hero-badge" variants={fadeInUp}>
                <span className="hero-badge-dot"></span>
                Available for freelance projects
              </motion.div>
              <motion.h1 variants={fadeInUp}>
                Hi, I'm <span>Pavan Kumar Tikkani</span>
              </motion.h1>
              <motion.p className="hero-title" variants={fadeInUp}>
                Principal Software Architect | AI & Automation Consultant
              </motion.p>
              <motion.p variants={fadeInUp}>
                Transforming businesses through AI-powered automation, modern web applications,
                and cloud infrastructure. 17+ years of enterprise experience with $1M+ in
                documented cost savings.
              </motion.p>
              <motion.div className="hero-buttons" variants={fadeInUp}>
                <a href="#contact" className="btn btn-primary">
                  Get in Touch <ArrowRight size={18} />
                </a>
                <a href="#projects" className="btn btn-secondary">
                  View Projects
                </a>
              </motion.div>
            </div>
            <motion.div className="hero-image" variants={fadeInUp}>
              <div className="hero-avatar">PK</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="section-header">
            <h2>About Me</h2>
            <p>Building enterprise solutions that drive real business impact</p>
          </div>
          <div className="about-content">
            <div className="about-text">
              <h3>Founder & CEO at Prag-Matic</h3>
              <p>
                I'm a Principal Software Architect specializing in enterprise AI solutions,
                full-stack development, and cloud infrastructure. As the founder of Prag-Matic
                (Nubewired Software Technologies), I build production-grade automation platforms
                that integrate with enterprise systems.
              </p>
              <p>
                My expertise spans building type-safe, scalable applications with modern web
                technologies (Next.js, tRPC, Prisma) while architecting cloud infrastructure
                on AWS and Azure. I'm passionate about RAG systems, AI/ML engineering, and
                creating tools that make businesses more efficient.
              </p>
              <div className="about-stats">
                <div className="stat-card">
                  <h4>17+</h4>
                  <p>Years Experience</p>
                </div>
                <div className="stat-card">
                  <h4>$1M+</h4>
                  <p>Cost Savings Delivered</p>
                </div>
                <div className="stat-card">
                  <h4>50+</h4>
                  <p>Teams Supported</p>
                </div>
                <div className="stat-card">
                  <h4>1000+</h4>
                  <p>Servers Managed</p>
                </div>
              </div>
            </div>
            <div>
              <div className="about-stats">
                <div className="stat-card">
                  <h4>AI & Automation</h4>
                  <p>RAG Pipelines, LLM Integration, Document Processing</p>
                </div>
                <div className="stat-card">
                  <h4>Full-Stack Dev</h4>
                  <p>Next.js, TypeScript, tRPC, Prisma</p>
                </div>
                <div className="stat-card">
                  <h4>Cloud & DevOps</h4>
                  <p>AWS, Azure, Kubernetes, Terraform</p>
                </div>
                <div className="stat-card">
                  <h4>Enterprise</h4>
                  <p>SAP Integration, HIPAA Compliance</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills">
        <div className="container">
          <div className="section-header">
            <h2>Technical Expertise</h2>
            <p>Technologies and tools I work with</p>
          </div>
          <motion.div
            className="skills-grid"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.div className="skill-category" variants={fadeInUp}>
              <h3><Code size={24} /> Languages & Frameworks</h3>
              <div className="skill-tags">
                {['TypeScript', 'Python', 'Golang', 'JavaScript', 'Next.js', 'React', 'Node.js', 'tRPC'].map(
                  (skill) => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  )
                )}
              </div>
            </motion.div>
            <motion.div className="skill-category" variants={fadeInUp}>
              <h3><Database size={24} /> Backend & Database</h3>
              <div className="skill-tags">
                {['Prisma ORM', 'PostgreSQL', 'REST APIs', 'GraphQL', 'Zod', 'Redis', 'MongoDB'].map(
                  (skill) => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  )
                )}
              </div>
            </motion.div>
            <motion.div className="skill-category" variants={fadeInUp}>
              <h3><Brain size={24} /> AI & Machine Learning</h3>
              <div className="skill-tags">
                {['RAG Systems', 'LLM Integration', 'Document Processing', 'Voice APIs', 'Embeddings', 'Prompt Engineering'].map(
                  (skill) => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  )
                )}
              </div>
            </motion.div>
            <motion.div className="skill-category" variants={fadeInUp}>
              <h3><Cloud size={24} /> Cloud & DevOps</h3>
              <div className="skill-tags">
                {['AWS', 'Azure', 'Kubernetes', 'Docker', 'Terraform', 'Ansible', 'CI/CD', 'GitHub Actions'].map(
                  (skill) => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  )
                )}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <div className="container">
          <div className="section-header">
            <h2>Featured Projects</h2>
            <p>AI-powered solutions built for real business impact</p>
          </div>
          <motion.div
            className="projects-grid"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.div className="project-card" variants={fadeInUp}>
              <div className="project-header">
                <h3>OrderFlow AI</h3>
                <p>Enterprise Automation Platform</p>
              </div>
              <div className="project-content">
                <p>
                  End-to-end automation solution for procure-to-pay and order-to-cash workflows
                  with SAP Business One integration. Intelligently extracts data from multi-format
                  documents (PDF, Excel, images) and automates business processes.
                </p>
                <div className="project-impact">
                  <strong>Impact:</strong> 80% reduction in manual document processing time
                </div>
                <div className="project-tech">
                  {['Next.js', 'tRPC', 'Prisma', 'PostgreSQL', 'Zod', 'SAP'].map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div className="project-card" variants={fadeInUp}>
              <div className="project-header">
                <h3>Nexus AI Platform v2</h3>
                <p>Multi-Agent Research Platform</p>
              </div>
              <div className="project-content">
                <p>
                  Comprehensive AI research platform featuring 8 specialized agents: Scholar
                  (scientific research), Sentinel (regulatory compliance), Scout (patent analysis),
                  Gaia (ESG monitoring), Spark/Vidya (multilingual math education), and more.
                </p>
                <div className="project-impact">
                  <strong>Impact:</strong> Unified platform enabling specialized research across multiple domains
                </div>
                <div className="project-tech">
                  {['Next.js', 'AI Agents', 'RAG', 'Multiple APIs'].map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div className="project-card" variants={fadeInUp}>
              <div className="project-header">
                <h3>Knova</h3>
                <p>Custom RAG Engineering Pipeline</p>
              </div>
              <div className="project-content">
                <p>
                  Domain-specific knowledge extraction system enabling intelligent document analysis
                  and information synthesis. Designed for research scientists to automate literature
                  reviews and extract insights from academic papers.
                </p>
                <div className="project-impact">
                  <strong>Impact:</strong> Automated research workflows for faster decision-making
                </div>
                <div className="project-tech">
                  {['RAG', 'Embeddings', 'LLM', 'Vector DB'].map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div className="project-card" variants={fadeInUp}>
              <div className="project-header">
                <h3>Aura</h3>
                <p>AI Voice Assistant</p>
              </div>
              <div className="project-content">
                <p>
                  Conversational AI platform with voice-based interaction for hands-free business
                  operations. Integrates RAG pipelines, voice APIs, web search, and task automation
                  through natural language commands.
                </p>
                <div className="project-impact">
                  <strong>Impact:</strong> Enabled voice-driven workflows and multi-modal information retrieval
                </div>
                <div className="project-tech">
                  {['Voice APIs', 'RAG', 'Web Search', 'NLP'].map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience">
        <div className="container">
          <div className="section-header">
            <h2>Professional Experience</h2>
            <p>A track record of delivering enterprise solutions</p>
          </div>
          <div className="experience-timeline">
            <div className="experience-item">
              <div className="experience-date">May 2023 - Present</div>
              <div className="experience-content">
                <h3>Founder & CEO</h3>
                <h4>Prag-Matic (Nubewired Software Technologies)</h4>
                <ul>
                  <li>Built OrderFlow AI - Enterprise AI automation platform with SAP Business One integration</li>
                  <li>Developed Nexus AI Platform v2 - Multi-agent AI research platform with 8 specialized agents</li>
                  <li>Created Knova - Custom RAG pipeline for domain-specific knowledge extraction</li>
                  <li>Developed Aura - AI voice assistant for hands-free business operations</li>
                </ul>
              </div>
            </div>

            <div className="experience-item">
              <div className="experience-date">Jan 2021 - May 2023</div>
              <div className="experience-content">
                <h3>Principal Architect - DevOps</h3>
                <h4>Cytiva (Danaher)</h4>
                <ul>
                  <li>Architected Terraform-ServiceNow integration delivering $1M+ annual cost savings</li>
                  <li>Developed custom Terraform provider extension in Go for Azure DevOps and GitHub Enterprise</li>
                  <li>Spearheaded CI/CD pipeline automation across multiple teams</li>
                  <li>Designed serverless solutions on AWS leveraging Lambda, API Gateway, and EventBridge</li>
                </ul>
              </div>
            </div>

            <div className="experience-item">
              <div className="experience-date">Aug 2016 - Nov 2020</div>
              <div className="experience-content">
                <h3>Principal Architect - DevOps</h3>
                <h4>BioClinica</h4>
                <ul>
                  <li>Designed HIPAA-compliant infrastructure in AWS Cloud</li>
                  <li>Reduced release timelines by 50% through optimized CI/CD pipelines</li>
                  <li>Designed enterprise Ansible Tower/AWX infrastructure with RBAC for 50+ teams</li>
                  <li>Developed dynamic inventory scripts for automated discovery of 1000+ servers</li>
                </ul>
              </div>
            </div>

            <div className="experience-item">
              <div className="experience-date">2008 - 2016</div>
              <div className="experience-content">
                <h3>Previous Roles</h3>
                <h4>IBM, Unisys, Hewlett Packard, HSBC</h4>
                <ul>
                  <li>Senior Technical Specialist at IBM - Automated release pipelines, Blue/Green deployments</li>
                  <li>Technical Lead at Unisys - DevOps practices, Docker containerization</li>
                  <li>Technical Consultant at HP - Application build/deployment workflows</li>
                  <li>IT Analyst at HSBC - Active Directory, branch operations management</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="education">
        <div className="container">
          <div className="section-header">
            <h2>Education & Certifications</h2>
            <p>Continuous learning and professional development</p>
          </div>
          <div className="education-grid">
            <div className="education-card">
              <h3><GraduationCap size={24} /> Education</h3>
              <div className="education-item">
                <h4>Bachelor of Engineering in Information Technology</h4>
                <p>CCET, Bhilainagar | 2000 - 2004</p>
              </div>
            </div>

            <div className="education-card">
              <h3><Award size={24} /> Certifications</h3>
              <ul className="cert-list">
                <li><CheckCircle size={18} /> AWS Certified DevOps Professional</li>
                <li><CheckCircle size={18} /> AWS Certified SysOps Administrator</li>
                <li><CheckCircle size={18} /> AWS Certified Security - Specialty</li>
                <li><CheckCircle size={18} /> Certified Kubernetes Administrator (CKA)</li>
                <li><CheckCircle size={18} /> Certified Kubernetes Security Specialist (CKS)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact">
        <div className="container">
          <div className="section-header">
            <h2>Let's Work Together</h2>
            <p>Ready to transform your business with AI-powered solutions?</p>
          </div>
          <div className="contact-content">
            <div className="contact-info">
              <h3>Get in Touch</h3>
              <p>
                I'm available for freelance projects, consulting engagements, and full-time
                opportunities. Let's discuss how I can help your business.
              </p>
              <div className="contact-links">
                <a href="mailto:pavan_2004it@hotmail.com" className="contact-link">
                  <Mail size={20} />
                  <span>pavan_2004it@hotmail.com</span>
                </a>
                <a href="tel:+919591155775" className="contact-link">
                  <Phone size={20} />
                  <span>+91 959 115 5775</span>
                </a>
                <a href="https://linkedin.com/in/pavan-tikkani" target="_blank" rel="noopener noreferrer" className="contact-link">
                  <Linkedin size={20} />
                  <span>linkedin.com/in/pavan-tikkani</span>
                </a>
                <a href="https://github.com/pktikkani" target="_blank" rel="noopener noreferrer" className="contact-link">
                  <Github size={20} />
                  <span>github.com/pktikkani</span>
                </a>
                <div className="contact-link">
                  <MapPin size={20} />
                  <span>Bangalore, India</span>
                </div>
              </div>
            </div>
            <div className="contact-cta">
              <h3>Ready to Start a Project?</h3>
              <p>
                Whether you need AI automation, full-stack development, or cloud architecture
                consulting, I'm here to help bring your vision to life.
              </p>
              <a href="mailto:pavan_2004it@hotmail.com" className="btn">
                Send an Email <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-links">
            <a href="https://linkedin.com/in/pavan-tikkani" target="_blank" rel="noopener noreferrer">
              <Linkedin size={20} />
            </a>
            <a href="https://github.com/pktikkani" target="_blank" rel="noopener noreferrer">
              <Github size={20} />
            </a>
            <a href="mailto:pavan_2004it@hotmail.com">
              <Mail size={20} />
            </a>
          </div>
          <p>&copy; {new Date().getFullYear()} Pavan Kumar Tikkani. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
