import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Code2, Cpu, Eye, GraduationCap, Layers, Menu, Sparkles, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProjectDetail } from '@/components/project-detail'
import { AnimatedHeadline, TiltPortrait } from '@/components/portfolio-motion'
import portrait from '@/assets/amr-hytham.png.asset.json'
import { experiences, services, skillGroups, socialLinks } from '@/lib/portfolio-content'

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Amr Hytham | AI & Machine Learning Engineer' },
    { name: 'description', content: 'Explore Amr Hytham’s machine learning, data science, deep learning, and computer vision projects, skills, and services.' },
    { property: 'og:title', content: 'Amr Hytham | AI & Machine Learning Engineer' },
    { property: 'og:description', content: 'Practical AI and data-driven solutions. Discover Amr Hytham’s projects and get in touch.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
})

const sections = ['About', 'Education', 'Skills', 'Experience', 'Services', 'Projects', 'Contact']
const serviceIcons = [BrainCircuit, Layers, Cpu, Eye, Code2, Sparkles]

function SectionHeading({ number, title }: { number: string; title: string }) {
  return <div className="section-heading"><span className="section-number">{number}</span><h2><span className="mark">{title}</span></h2></div>
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActiveSection(entry.target.id)
    }, { rootMargin: '-25% 0px -50% 0px' })
    document.querySelectorAll('main section[id]').forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])
  return <>
    <nav className="site-nav" aria-label="Main navigation"><div className="wrap nav-inner">
      <a className="wordmark" href="#home" onClick={() => setMenuOpen(false)}>Amr<span>.</span></a>
      <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>{sections.map(section => <a key={section} href={`#${section.toLowerCase()}`} className={activeSection === section.toLowerCase() ? 'active' : ''} onClick={() => setMenuOpen(false)}>{section}</a>)}</div>
      <Button variant="ghost" size="icon" className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
    </div></nav>
    <main>
      <header className="hero" id="home"><div className="wrap hero-grid">
        <div className="hero-copy"><div className="hero-pills"><span className="availability"><span className="status-dot" />Open to Work</span><span className="location">Cairo, Egypt</span></div>
          <h1>Amr Hytham<span className="name-dot">.</span></h1>
          <p className="hero-role">AI & Machine Learning Engineer</p>
          <p className="hero-tagline">Turning Data into<br /><AnimatedHeadline /></p>
          <blockquote>“I don't stop at identifying a problem — I keep debugging, experimenting, and refining until I find a solution that works.”</blockquote>
          <div className="hero-actions"><Button variant="portfolio" asChild><a href="#projects">View Projects <ArrowRight /></a></Button><Button variant="portfolioOutline" asChild><a href={socialLinks.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a></Button><Button variant="portfolioOutline" asChild><a href={socialLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a></Button></div>
        </div>
        <div className="portrait-area"><TiltPortrait><img src={portrait.url} alt="Amr Hytham" /></TiltPortrait><div className="portrait-badge"><span className="badge-symbol"><BrainCircuit size={23} /></span><div><strong>ML · DL · NLP · CV</strong><span>Model Deployment</span></div></div><span className="portrait-caption">A MINDSET BUILT FOR PROBLEM SOLVING</span></div>
      </div><a className="scroll-link" href="#about" aria-label="Scroll to About"><ArrowDown size={17} /></a></header>
      <div className="marquee" aria-hidden="true"><div>{Array.from({ length: 4 }, (_, i) => <span key={i}>MACHINE LEARNING <b>✳</b> DATA SCIENCE <b>✳</b> DEEP LEARNING <b>✳</b> COMPUTER VISION <b>✳</b> NLP <b>✳</b></span>)}</div></div>
      <section id="about" className="page-section"><div className="wrap"><SectionHeading number="02" title="About Me" /><div className="about-copy">
        <p className="about-intro">I'm a Computer Science student focused on Machine Learning, Data Science, Deep Learning (Computer Vision, NLP) with hands-on experience working on practical AI and data-driven projects. My work involves exploring datasets, developing machine learning models, and building computer vision solutions that turn raw data into meaningful results.</p>
        <p>Through my projects, I've developed practical skills in data preprocessing, exploratory data analysis (EDA), feature engineering, model development, and performance evaluation using Python, Pandas, NumPy, Matplotlib, and Scikit-learn. I'm also building my experience in deep learning, image processing, and computer vision using TensorFlow/Keras and OpenCV.</p>
        <p>What sets me apart is my problem-solving mindset. Rather than treating errors as obstacles, I investigate their root causes, test different approaches, and work to understand the underlying mechanisms behind each solution. I believe that understanding why a method works is just as important as implementing it.</p>
        <p>I'm continuously improving my technical skills through hands-on projects and experimentation, with a focus on building reliable, practical solutions. I'm open to freelance projects, collaborative opportunities, and entry-level roles where I can apply my skills, solve real-world problems, and continue growing as an AI engineer.</p>
      </div></div></section>
      <section id="education" className="page-section"><div className="wrap"><SectionHeading number="03" title="Education" /><div className="education-row"><div className="education-icon"><GraduationCap size={30} /></div><div><h3>Bachelor's Degree in Computer Science<br /><span>Specialization in AI & Data Science</span></h3><p className="university">Zagazig National University</p><p className="body-copy">Focused on Machine Learning and Data Science, with practical project work in Computer Vision, regression, and classification.</p></div></div></div></section>
      <section id="skills" className="page-section"><div className="wrap"><SectionHeading number="04" title="Skills" /><div className="skill-groups">{skillGroups.map(group => <div className="skill-group" key={group.title}><h3>{group.title}</h3><div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div></div>)}</div></div></section>
      <section id="experience" className="page-section"><div className="wrap"><SectionHeading number="05" title="Experience" /><div className="experience-list">{experiences.map(item => <article className="experience-item" key={item.organization}><div className="experience-top"><h3>{item.title}</h3><span className="experience-type">{item.type}</span></div><p className="organization">{item.organization}</p>{item.type === 'Instructor' && <p className="instructor-focus">Deep Learning & Computer Vision Instructor</p>}<div className="skill-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></article>)}</div></div></section>
      <section id="services" className="page-section"><div className="wrap"><SectionHeading number="06" title="Services" /><div className="services-grid">{services.map((service, i) => { const Icon = serviceIcons[i] ?? BrainCircuit; return <article className="service-item" key={service.title}><div className="service-top"><Icon size={25} /><span>{String(i + 1).padStart(2, '0')}</span></div><h3>{service.title}</h3><p>{service.description}</p><div className="deliverables"><strong>Deliverables:</strong> {service.deliverables}</div></article> })}</div><p className="services-closing">Let's turn data into <span className="mark">impact.</span></p></div></section>
      <section id="projects" className="page-section"><div className="wrap"><SectionHeading number="07" title="Projects" /><ProjectDetail /></div></section>
      <section id="contact" className="page-section contact-section"><div className="wrap"><div className="contact-heading"><span className="contact-number">08</span><h2>CONTACT</h2><span className="contact-rule" /></div><h3>Let's Build Something<br /><span className="mark">Meaningful.</span></h3><p>I'm open to entry-level opportunities, collaborative projects, and data-driven problem-solving challenges.</p><div className="contact-links"><Button variant="contactPrimary" asChild><a href={socialLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a></Button><Button variant="contactOutline" asChild><a href={socialLinks.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a></Button><Button variant="contactOutline" asChild><a href={socialLinks.phone}>01069621220 <ArrowUpRight /></a></Button><Button variant="contactOutline" asChild><a href={socialLinks.email}>amrkerollos@gmail.com <ArrowUpRight /></a></Button></div></div></section>
    </main>
    <footer className="site-footer"><div className="wrap"><a className="wordmark" href="#home">Amr<span>.</span></a><p>© 2026 Amr Hytham · AI & Machine Learning Engineer · Cairo, Egypt</p><a href="#home" aria-label="Back to top"><ArrowUpRight size={20} /></a></div></footer>
  </>
}
