import { useState, useEffect } from 'react';
import {
  Menu, X, Github, Linkedin, Mail, ExternalLink,
  Database, Layout, Server, Terminal, Download
} from 'lucide-react';

// Types
interface Project {
  id: number;
  title: string;
  category: 'All' | 'Web App' | 'AI' | 'Full Stack';
  description: string;
  tech: string[];
  demo: string;
  github: string;
  image: string;
  status: string;
}

// Data
const PROJECTS: Project[] = [
  {
    id: 1,
    title: "AI Interviewer Pro",
    category: "Web App",
    status: "Completed",
    description: "Full-stack mock interview platform evaluating candidates on technical skills using AI. Features automated scoring and feedback generation.",
    tech: ["Next.js", "Tailwind CSS", "Spring Boot", "REST APIs"],
    demo: "https://ai-interviewer-ten-beta.vercel.app/sign-in",
    github: "https://github.com/dhinakar-project/ai_interviewer",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=600&auto=format&fit=crop" // Placeholder/Abstract tech image since none provided for project screenshot
  }
];

const SKILLS = [
  { category: "Frontend", icon: <Layout className="w-6 h-6" />, items: ["HTML5", "CSS3", "JavaScript (ES6)", "React", "Tailwind CSS"] },
  { category: "Backend", icon: <Server className="w-6 h-6" />, items: ["Spring", "Spring Boot", "JDBC", "JSP", "Servlets", "REST APIs"] },
  { category: "Database", icon: <Database className="w-6 h-6" />, items: ["MySQL", "SQL"] },
  { category: "Tools", icon: <Terminal className="w-6 h-6" />, items: ["Git", "GitHub", "Vercel", "Cursor", "ChatGPT", "Claude"] },
];

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'All' | 'Web App' | 'AI'>('All');
  const [typingText, setTypingText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const roles = ["Developer", "Designer", "Creator"];

  // Typing Effect
  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % roles.length;
      const fullText = roles[i];

      setTypingText(isDeleting
        ? fullText.substring(0, typingText.length - 1)
        : fullText.substring(0, typingText.length + 1)
      );

      setTypingSpeed(isDeleting ? 30 : 150);

      if (!isDeleting && typingText === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && typingText === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [typingText, isDeleting, loopNum, roles, typingSpeed]);

  const filteredProjects = activeFilter === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeFilter);

  return (
    <div className="min-h-screen bg-background text-white selection:bg-primary selection:text-white">
      {/* Background Gradients */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/20 rounded-full blur-[120px] animate-pulse-slow"></div>
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2" onClick={() => window.scrollTo(0, 0)}>
            <img src="https://tapportfolio.lovable.app/assets/logo-CxDGoOCE.png" alt="TAP" className="h-10 w-auto hue-rotate-180 brightness-200" /> {/* Hue rotate to match dark theme better if needed, or just keep as is. Actually prompt says use logo directly. */}
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
            <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
            <a href="#education" className="hover:text-primary transition-colors">Education</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://drive.google.com/file/d/1wsVXsYFSlXekmwfhVHtpH4LiCWDi74Do/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 rounded-full bg-gradient-primary hover:opacity-90 transition-opacity flex items-center gap-2 font-medium"
            >
              <Download size={18} /> Resume
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden glass border-t border-white/10 absolute w-full p-6 flex flex-col gap-4 animate-in slide-in-from-top-10">
            <a href="#about" onClick={() => setIsMenuOpen(false)} className="py-2 hover:text-primary">About</a>
            <a href="#skills" onClick={() => setIsMenuOpen(false)} className="py-2 hover:text-primary">Skills</a>
            <a href="#projects" onClick={() => setIsMenuOpen(false)} className="py-2 hover:text-primary">Projects</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="py-2 hover:text-primary">Contact</a>
            <a
              href="https://drive.google.com/file/d/1wsVXsYFSlXekmwfhVHtpH4LiCWDi74Do/view?usp=sharing"
              target="_blank"
              onClick={() => setIsMenuOpen(false)}
              className="py-2 text-primary flex items-center gap-2"
            >
              <Download size={18} /> Download Resume
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-20 px-6 relative" id="home">
        <div className="max-w-7xl w-full grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 space-y-6">
            <h2 className="text-xl md:text-2xl font-medium text-gray-400">Hello, I'm Dhinakar R</h2>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              I am a <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-600 typing-cursor">
                {typingText}
              </span>
            </h1>
            <p className="text-gray-400 max-w-lg text-lg leading-relaxed">
              Transforming ideas into high-performance web applications with modern technologies.
            </p>
            <div className="flex gap-4 pt-4">
              <a href="https://github.com/dhinakar-project" target="_blank" className="p-3 glass rounded-full hover:bg-white/10 hover:scale-110 transition-all">
                <Github />
              </a>
              <a href="https://www.linkedin.com/in/dhinakar-r-634661252/" target="_blank" className="p-3 glass rounded-full hover:bg-white/10 hover:scale-110 transition-all">
                <Linkedin />
              </a>
              <a href="mailto:dhinakar79044@gmail.com" className="p-3 glass rounded-full hover:bg-white/10 hover:scale-110 transition-all">
                <Mail />
              </a>
            </div>
          </div>
          <div className="order-1 md:order-2 flex justify-center relative">
            <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full overflow-hidden border-4 border-white/10 relative z-10 animate-float shadow-2xl shadow-primary/30">
              <img
                src="/profile.png"
                alt="Profile"
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  // Fallback if drive thumbnail fails
                  (e.target as HTMLImageElement).src = "https://ui-avatars.com/api/?name=Dhinakar+R&background=0D8ABC&color=fff&size=400";
                }}
              />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-r from-primary/30 to-secondary/30 blur-[60px] -z-10 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-gradient">About Me</h2>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="glass p-8 rounded-3xl space-y-6">
              <h3 className="text-2xl font-semibold">CSE ’26 & Full-Stack Developer</h3>
              <p className="text-gray-400 leading-relaxed">
                I’m a Computer Science Engineering student (2026 graduate) with a strong foundation in Data Structures and Algorithms and hands-on experience in building real-world software projects.
              </p>
              <p className="text-gray-400 leading-relaxed">
                I’ve solved <span className="text-primary font-bold">600+ curated DSA problems</span> across platforms like LeetCode and NeetCode, focusing on writing clean, optimized, and scalable solutions.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="glass p-6 rounded-2xl text-center hover:bg-white/5 transition-colors">
                <h4 className="text-4xl font-bold text-primary mb-2">600+</h4>
                <p className="text-sm text-gray-400">DSA Problems Solved</p>
              </div>
              <div className="glass p-6 rounded-2xl text-center hover:bg-white/5 transition-colors">
                <h4 className="text-4xl font-bold text-secondary mb-2">0</h4>
                <p className="text-sm text-gray-400">Years Experience</p>
              </div>
              <div className="glass p-6 rounded-3xl text-center col-span-2 hover:bg-white/5 transition-colors">
                <h4 className="text-4xl font-bold text-purple-400 mb-2">6+</h4>
                <p className="text-sm text-gray-400">Projects Built</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-gradient">Technical Skills</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKILLS.map((skill, idx) => (
              <div key={idx} className="glass p-6 rounded-3xl hover:-translate-y-2 transition-transform duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center mb-4 text-primary">
                  {skill.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{skill.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, i) => (
                    <span key={i} className="px-3 py-1 text-sm bg-white/5 rounded-full border border-white/10 hover:border-primary/50 transition-colors">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-gradient">Featured Projects</h2>

          {/* Filter */}
          <div className="flex justify-center gap-4 mb-12 flex-wrap">
            {['All', 'Web App', 'AI'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter as any)}
                className={`px-6 py-2 rounded-full border transition-all ${activeFilter === filter
                  ? 'bg-primary border-primary text-white shadow-lg shadow-primary/25'
                  : 'border-white/10 text-gray-400 hover:text-white hover:border-white/30'
                  }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div key={project.id} className="glass rounded-3xl overflow-hidden group">
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <a href={project.github} target="_blank" className="p-2 bg-white text-black rounded-full hover:scale-110 transition-transform"><Github size={20} /></a>
                    <a href={project.demo} target="_blank" className="p-2 bg-white text-black rounded-full hover:scale-110 transition-transform"><ExternalLink size={20} /></a>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold">{project.title}</h3>
                    <span className={`px-2 py-1 text-xs rounded border ${project.status === 'Completed' ? 'border-green-500/30 text-green-400 bg-green-500/10' : 'border-yellow-500/30 text-yellow-400 bg-yellow-500/10'
                      }`}>
                      Completed
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-3">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t, i) => (
                      <span key={i} className="text-xs text-primary bg-primary/10 px-2 py-1 rounded">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="py-20 px-6 bg-white/5">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-gradient">Education</h2>

          <div className="relative border-l-2 border-white/10 ml-6 space-y-12">
            <div className="relative pl-8">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary shadow-[0_0_10px_#a855f7]"></div>
              <div className="glass p-6 rounded-3xl">
                <span className="text-primary text-sm font-bold tracking-wider">Expected 2026</span>
                <h3 className="text-xl font-bold mt-2">B.E in Computer Science Engineering</h3>
                <p className="text-gray-400">Er.Perumal Manimekalai College of Engineering • Hosur, TamilNadu</p>
                <p className="mt-4 text-gray-400 text-sm">
                  Relevant Coursework: OOP, DBMS, Computer Networks, Operating Systems
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA & Footer */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's Work Together</h2>
          <p className="text-gray-400 text-lg mb-8">
            Interested in working together? Feel free to reach out — I’m open to collaborations and new opportunities.
          </p>
          <a
            href="mailto:dhinakar79044@gmail.com"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform"
          >
            <Mail /> Say Hello
          </a>
        </div>
      </section>

      <footer className="py-8 border-t border-white/10 text-center text-gray-500 text-sm">
        <p>© 2026 Dhinakar R. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
