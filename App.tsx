
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// --- Assets Mapping ---
const CERT_DOCS = [
  { id: 1, name: "Blockchain & Web 3.0 Workshop", issuer: "EPNS SDE, MIT Chennai", icon: "fa-link" },
  { id: 2, name: "IoT and Blockchain: Challenges and Applications Workshop", issuer: "GCE Salem", icon: "fa-microchip" },
  { id: 3, name: "TCS NQT National Level Test", issuer: "TCS", icon: "fa-file-invoice" },
  { id: 4, name: "Generative AI Course", issuer: "Simplilearn", icon: "fa-brain" },
  { id: 5, name: "Generative AI Fundamentals", issuer: "Databricks Academy", icon: "fa-robot" },
  { id: 6, name: "Databricks Fundamentals & AI Agent Fundamentals", issuer: "Databricks Academy Accreditation", icon: "fa-database" },
  { id: 7, name: "yuva AI for All", issuer: "Ministry of Electronics and Information Technology (MeitY)", icon: "fa-chalkboard-teacher" }
];

const DRIVE_LINK = "https://drive.google.com/drive/folders/1FLE-2-0lfFPQpUHvOMDe-nQ0RWjxk9Lu";

const GridBackground = () => (
  <div className="fixed inset-0 z-[-1] pointer-events-none bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-60"></div>
);

const ThemeToggle = ({ darkMode, setDarkMode }: { darkMode: boolean; setDarkMode: (v: boolean) => void }) => (
  <button 
    onClick={() => setDarkMode(!darkMode)} 
    className="group p-3 rounded-lg text-slate-500 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all flex items-center justify-center min-w-[48px] min-h-[48px]"
  >
    {darkMode ? <i className="fas fa-sun text-lg"></i> : <i className="fas fa-moon text-lg"></i>}
  </button>
);

const Navbar = ({ darkMode, setDarkMode }: { darkMode: boolean; setDarkMode: (v: boolean) => void }) => {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      const offsetPosition = target.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-[60] transition-all duration-300 ${scrolled ? 'bg-white/90 dark:bg-[#0B1120]/90 backdrop-blur-md py-4 border-b border-slate-200 dark:border-slate-800' : 'bg-transparent py-8'}`}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8 flex justify-between items-center">
        <a href="#about" onClick={(e) => handleNavClick(e, '#about')} className="text-xl font-bold tracking-tight text-slate-900 dark:text-white group flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-500 group-hover:bg-purple-500 transition-colors"></div>
          Suganeshwaran R.
        </a>
        <div className="flex items-center gap-8">
          <div className="hidden md:flex items-center gap-8">
            {[
              { label: 'Experience', href: '#experience' },
              { label: 'Projects', href: '#projects' },
              { label: 'Skills', href: '#skills' }
            ].map((link) => (
              <a 
                key={link.label}
                href={link.href} 
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-500 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
            <a 
              href="mailto:suganeshgcesalem@gmail.com" 
              className="hidden sm:inline-flex bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-2.5 rounded-md text-sm font-medium hover:bg-purple-600 dark:hover:bg-purple-500 hover:text-white transition-all premium-shadow"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => (
  <motion.section 
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    id="about" 
    className="relative pt-40 pb-24 md:pt-56 md:pb-32 px-6 lg:px-8"
  >
    <div className="max-w-4xl mx-auto">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="flex items-center gap-3 mb-8"
      >
        <span className="w-10 h-0.5 bg-blue-600 dark:bg-blue-500"></span>
        <span className="text-blue-600 dark:text-blue-500 font-medium text-sm tracking-wide">AI-Powered Engineer & Data Architect</span>
      </motion.div>
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="text-5xl sm:text-6xl md:text-7xl font-bold mb-8 text-slate-900 dark:text-white tracking-tight leading-[1.15]"
      >
        Architecting Data. <br className="hidden sm:block" />
        <span className="bg-gradient-to-r from-blue-600 to-purple-500 bg-clip-text text-transparent dark:from-blue-500 dark:to-purple-400">Supercharged by AI.</span>
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-12 max-w-2xl font-light leading-relaxed flex flex-col gap-4"
      >
        <span>
          An <strong className="font-medium text-slate-900 dark:text-white">AI-powered worker</strong> with 3 years of experience in cloud ecosystems. I leverage <strong className="font-medium text-slate-900 dark:text-white">Agentic AI and GenAI models</strong> to accelerate development cycles and amplify productivity.
        </span>
        <span>
          Specializing in building resilient data pipelines using <strong className="font-medium text-slate-900 dark:text-white">Apache Airflow</strong> and optimizing deployments via Docker & Kubernetes across AWS and Azure.
        </span>
      </motion.p>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
      >
        <a 
          href="mailto:suganeshgcesalem@gmail.com" 
          className="inline-flex items-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-lg font-medium transition-all hover:bg-purple-600 dark:hover:bg-purple-500 hover:text-white premium-shadow group"
        >
          Contact Me
          <i className="fas fa-arrow-right text-sm group-hover:translate-x-1 transition-transform"></i>
        </a>
        <div className="flex items-center gap-4 px-2">
          <a href="https://linkedin.com/in/suganeshwaran-r-388205233" target="_blank" rel="noreferrer" className="w-12 h-12 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:border-purple-500 hover:text-purple-600 dark:hover:text-purple-500 transition-all">
            <i className="fab fa-linkedin-in text-lg"></i>
          </a>
          <a href="https://github.com/ragusugu" target="_blank" rel="noreferrer" className="w-12 h-12 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:border-purple-500 hover:text-purple-600 dark:hover:text-purple-500 transition-all">
            <i className="fab fa-github text-lg"></i>
          </a>
        </div>
      </motion.div>
    </div>
  </motion.section>
);

const Experience = () => (
  <section id="experience" className="py-32 px-6 lg:px-8 relative border-t border-slate-200/50 dark:border-slate-800/50">
    <div className="max-w-4xl mx-auto relative z-10">
      <h2 className="text-3xl font-bold mb-16 text-slate-900 dark:text-white tracking-tight flex items-center gap-4">
        Work Experience
        <div className="h-px bg-slate-200 dark:bg-slate-800 flex-1 ml-4"></div>
      </h2>
      
      <div className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 p-8 sm:p-12 rounded-xl premium-shadow">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-10 pb-10 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Big Data Engineer</h3>
            <p className="text-blue-600 dark:text-blue-500 font-medium">SATURAM - Advanced Data Engineering</p>
          </div>
          <div className="shrink-0 text-slate-500 dark:text-slate-400 font-medium text-sm bg-slate-50 dark:bg-slate-800/50 px-4 py-2 rounded-md">
            2023 – Present
          </div>
        </div>
        
        <div className="space-y-8 text-slate-600 dark:text-slate-300 font-light leading-relaxed">
          <div className="flex items-start gap-4">
            <i className="fas fa-check text-blue-600 dark:text-blue-500 mt-1 text-sm shrink-0 opacity-80"></i>
            <p>
              Architected and monitored complex workflows using <strong className="font-medium text-slate-900 dark:text-white">Apache Airflow</strong>, ensuring high reliability and precise dependency handling for critical production-grade data pipelines.
            </p>
          </div>
          <div className="flex items-start gap-4">
            <i className="fas fa-check text-blue-600 dark:text-blue-500 mt-1 text-sm shrink-0 opacity-80"></i>
            <p>
              Managed scalable cloud environments using <strong className="font-medium text-slate-900 dark:text-white">Docker & Kubernetes</strong> (Pods, Deployments, Services). Streamlined CI/CD processes via Jenkins to automate and secure deployments across AWS and Azure ecosystems.
            </p>
          </div>
          <div className="flex items-start gap-4">
            <i className="fas fa-check text-blue-600 dark:text-blue-500 mt-1 text-sm shrink-0 opacity-80"></i>
            <p>
              Resolved critical performance bottlenecks in both frontend and backend environments to maintain operational stability during peak high-traffic events.
            </p>
          </div>
        </div>
        
        <div className="mt-12 pt-10 border-t border-slate-100 dark:border-slate-800">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 font-medium uppercase tracking-widest">Tech Stack</p>
          <div className="flex flex-wrap gap-3">
            {["Apache Airflow", "Docker", "Kubernetes", "AWS", "Azure", "Python", "Snowflake", "Terraform"].map((skill, idx) => (
              <span key={idx} className="px-4 py-2 bg-slate-50 dark:bg-[#1e293b] text-slate-700 dark:text-slate-300 rounded-md text-sm border border-slate-200 dark:border-slate-700 hover:border-purple-500 transition-colors">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Projects = () => {
  const [activeId, setActiveId] = useState<number>(0);
  const [isAutoLooping, setIsAutoLooping] = useState(true);

  const projectsData = [
    {
      title: "Blockchain ML Fraud Detection",
      description: "Implemented high-performance pipelines for extracting Ethereum data via asynchronous APIs, integrating advanced ML models to detect high-risk crypto transactions.",
      points: [
        "Integrated advanced ML models to detect high-risk crypto transactions and implemented robust automated fallbacks.",
        "Achieved over 99.5% uptime for real-time analysis through containerization and comprehensive monitoring."
      ],
      isWeb3: true,
      tags: ["Ethereum", "Machine Learning", "Python"]
    },
    {
      title: "Automated AWS Data Lake",
      description: "Architected a Terraform-provisioned AWS environment for raw data ingestion into a Medallion architecture. Optimized Bronze/Silver processing via AWS Glue.",
      points: [
        "Processed Bronze/Silver layers via AWS Glue and modeled curated Gold-layer insights.",
        "Optimized development cycles and code quality using AI-driven Vibe Coding techniques.",
        "Designed an interactive Streamlit dashboard enabling real-time visualization for business intelligence."
      ],
      isWeb3: false,
      tags: ["AWS", "Terraform", "Data Lake"]
    },
    {
      title: "AI Synthetic Data Generator",
      description: "Pioneered an Azure-based generator enabling realistic multi-table synthetic dataset creation. Integrated Azure OpenAI with relationship analyses.",
      points: [
        "Seamlessly integrated Azure OpenAI with advanced relationship analysis for precise data generation.",
        "Implemented comprehensive authentication and data security management essential for enterprise trust."
      ],
      isWeb3: false,
      tags: ["Azure", "OpenAI", "Generative AI"]
    }
  ];

  useEffect(() => {
    if (!isAutoLooping) return;
    const timer = setInterval(() => {
      setActiveId((prev) => (prev + 1) % projectsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isAutoLooping, projectsData.length]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('#projects-grid')) {
        setIsAutoLooping(true);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <section id="projects" className="py-32 px-6 lg:px-8 border-t border-slate-200/50 dark:border-slate-800/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-16 text-slate-900 dark:text-white tracking-tight flex items-center gap-4">
          Featured Projects
          <div className="h-px bg-slate-200 dark:bg-slate-800 flex-1 ml-4"></div>
        </h2>
        
        <div id="projects-grid" className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 items-stretch">
          {projectsData.map((proj, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              key={i} 
              onClick={() => {
                setIsAutoLooping(false);
                setActiveId(i);
              }}
              className={`group flex flex-col bg-white dark:bg-[#0f172a] border p-6 sm:p-8 rounded-xl premium-shadow transition-all duration-300 cursor-pointer h-full relative overflow-hidden ${activeId === i ? (proj.isWeb3 ? 'border-purple-500 ring-1 ring-purple-500 shadow-md' : 'border-blue-500 ring-1 ring-blue-500 shadow-md') : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'}`}
            >
              {proj.isWeb3 && (
                <div className={`absolute top-0 right-0 w-24 h-24 ${activeId === i ? 'bg-purple-500/20' : 'bg-purple-500/10'} rounded-bl-full pointer-events-none -mr-4 -mt-4 transition-colors`}></div>
              )}
              
              <div className="flex-1">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-6 transition-colors ${activeId === i ? (proj.isWeb3 ? 'bg-purple-600 dark:bg-purple-500 text-white' : 'bg-blue-600 dark:bg-blue-500 text-white') : 'bg-slate-50 dark:bg-slate-800 text-slate-400 group-hover:bg-slate-900 dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-slate-900'}`}>
                  <i className={`fas ${proj.isWeb3 ? 'fa-link' : i === 1 ? 'fa-database' : 'fa-robot'}`}></i>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 leading-tight">
                  {proj.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 font-light text-sm mb-6 leading-relaxed line-clamp-4">
                  {proj.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 mt-auto pt-2">
                {proj.tags.map(tag => (
                  <span key={tag} className={`text-xs font-medium px-2.5 py-1 rounded transition-colors ${activeId === i ? (proj.isWeb3 ? 'bg-purple-500/10 text-purple-600 dark:text-purple-400' : 'bg-blue-500/10 text-blue-600 dark:text-blue-400') : 'text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/50'}`}>
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Details Panel */}
        <motion.div 
          layout
          className={`bg-white dark:bg-[#0f172a] border p-8 sm:p-10 rounded-2xl premium-shadow transition-colors duration-500 ${projectsData[activeId].isWeb3 ? 'border-purple-500/30' : 'border-blue-500/30'}`}
        >
          <div className="flex items-center gap-4 mb-8 pb-6 border-b border-slate-100 dark:border-slate-800/50">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-slate-50 dark:bg-slate-800/50 ${projectsData[activeId].isWeb3 ? 'text-purple-500' : 'text-blue-500'}`}>
              <i className="fas fa-layer-group text-lg"></i>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-1">Key Highlights</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white leading-tight">
                {projectsData[activeId].title}
              </h3>
            </div>
          </div>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeId}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <ul className="space-y-4 list-none">
                {projectsData[activeId].points.map((point, pi) => (
                  <li key={pi} className="flex gap-4 items-start text-slate-600 dark:text-slate-300 text-sm sm:text-base font-light">
                    <i className={`fas fa-check mt-1 shrink-0 ${projectsData[activeId].isWeb3 ? 'text-purple-500' : 'text-blue-500'} opacity-80`}></i>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

const Skills = () => {
  const categories = [
    { title: "Languages & Frameworks", skills: ["Python", "Flask", "React", "Web3.py", "Shell Scripting"], isWeb3: true },
    { title: "DevOps & Cloud", skills: ["AWS", "Azure", "Docker", "Kubernetes", "Terraform (IaC)"] },
    { title: "Data Engineering", skills: ["Databricks", "Apache Airflow", "Snowflake", "ETL/ELT", "Jenkins"] },
    { title: "Databases", skills: ["MySQL", "PostgreSQL", "Ethereum Extraction"] }
  ];

  return (
    <section id="skills" className="py-32 px-6 lg:px-8 border-t border-slate-200/50 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-900/20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-16 text-slate-900 dark:text-white tracking-tight flex items-center gap-4">
          Core Expertise
          <div className="h-px bg-slate-200 dark:bg-slate-800 flex-1 ml-4"></div>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat, i) => (
            <div key={i} className={`relative overflow-hidden p-8 sm:p-10 bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200 dark:border-slate-800 premium-shadow group transition-all duration-300 ${cat.isWeb3 ? 'hover:border-purple-500/50' : 'hover:border-blue-500/50'}`}>
              
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-transparent to-slate-100 dark:to-slate-800/50 rounded-bl-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              <div className="flex items-center gap-4 mb-8 relative z-10">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-slate-50 dark:bg-[#1e293b] border border-slate-100 dark:border-slate-800 ${cat.isWeb3 ? 'text-purple-500' : 'text-blue-500'} group-hover:scale-110 transition-transform duration-300`}>
                  <i className={`fas ${i === 0 ? 'fa-code' : i === 1 ? 'fa-cloud' : i === 2 ? 'fa-network-wired' : 'fa-database'} text-lg`}></i>
                </div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white tracking-wide">{cat.title}</h4>
              </div>
              
              <div className="flex flex-wrap gap-3 relative z-10">
                {cat.skills.map((skill, si) => (
                  <span key={si} className={`px-4 py-2 bg-slate-50 dark:bg-[#1e293b] text-slate-600 dark:text-slate-300 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700/50 transition-colors ${cat.isWeb3 ? 'group-hover:border-purple-500/30 group-hover:bg-purple-500/5' : 'group-hover:border-blue-500/30 group-hover:bg-blue-500/5'}`}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Education = () => {
  const [certs, setCerts] = useState(CERT_DOCS);

  useEffect(() => {
    const timer = setInterval(() => {
      setCerts(prev => {
        const arr = [...prev];
        const first = arr.shift();
        if (first) arr.push(first);
        return arr;
      });
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="education" className="py-32 px-6 lg:px-8 border-t border-slate-200/50 dark:border-slate-800/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-16 text-slate-900 dark:text-white tracking-tight flex items-center gap-4">
          Education & Certifications
          <div className="h-px bg-slate-200 dark:bg-slate-800 flex-1 ml-4"></div>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Education List */}
          <div className="space-y-12">
            <div className="relative pl-8 before:absolute before:left-0 before:top-2 before:bottom-0 before:w-px before:bg-slate-200 dark:before:bg-slate-800">
               <span className="absolute left-[-4px] top-2.5 w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-500 ring-4 ring-white dark:ring-[#0B1120]"></span>
               <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">B.E. Computer Science</h3>
               <p className="text-blue-600 dark:text-blue-500 text-sm font-medium mb-3">Govt. College of Engineering, Salem</p>
               <p className="text-slate-500 dark:text-slate-400 text-sm">2020 – 2023</p>
            </div>
            <div className="relative pl-8 before:absolute before:left-0 before:top-2 before:bottom-0 before:w-px before:bg-slate-200 dark:before:bg-slate-800">
               <span className="absolute left-[-4px] top-2.5 w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600 ring-4 ring-white dark:ring-[#0B1120]"></span>
               <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Diploma in Computer Science</h3>
               <p className="text-slate-600 dark:text-slate-400 text-sm font-medium mb-3">Muthayammal Polytechnic Institution</p>
               <p className="text-slate-500 dark:text-slate-400 text-sm">2018 – 2020</p>
            </div>
          </div>
          
          {/* Credentials */}
          <div>
            <div className="bg-slate-50 dark:bg-[#0f172a] p-8 rounded-xl border border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-wider">Key Credentials</h3>
              <div className="h-[230px] relative mb-4">
                <ul className="relative w-full h-full">
                  <AnimatePresence initial={false}>
                    {certs.slice(0, 4).map((cert, index) => {
                      let yPos = 0, xPos = 0, scale = 1, opacity = 1, zIndex = 1;
                      if (index === 0) {
                        yPos = 0; xPos = 40; scale = 0.85; opacity = 0.4; zIndex = 5;
                      } else if (index === 1) {
                        yPos = 70; xPos = 0; scale = 1; opacity = 1; zIndex = 10;
                      } else if (index === 2) {
                        yPos = 140; xPos = 40; scale = 0.85; opacity = 0.4; zIndex = 5;
                      } else {
                        yPos = 190; xPos = 60; scale = 0.7; opacity = 0; zIndex = 1;
                      }

                      return (
                        <motion.li 
                          key={cert.id}
                          initial={{ opacity: 0, scale: 0.7, y: 190, x: 60 }}
                          animate={{ opacity, y: yPos, x: xPos, scale, zIndex }}
                          exit={{ opacity: 0, scale: 0.7, y: -50, x: 60 }}
                          transition={{ duration: 0.6, type: "spring", bounce: 0.15 }}
                          className="absolute top-2 left-0 w-[85%] flex gap-4 items-center bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-slate-700/80 p-4 rounded-xl premium-shadow"
                        >
                          <div className="w-10 h-10 rounded shrink-0 bg-slate-50 dark:bg-[#0f172a] flex items-center justify-center border border-slate-200 dark:border-slate-700">
                            <i className={`fas ${cert.icon || 'fa-certificate'} text-blue-600 dark:text-blue-500 text-sm`}></i>
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight mb-1">{cert.name}</p>
                            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{cert.issuer}</p>
                          </div>
                        </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </ul>
              </div>
              <a 
                href={DRIVE_LINK} 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-500 hover:text-purple-600 dark:hover:text-purple-500 transition-colors"
              >
                View all on Google Drive <i className="fas fa-external-link-alt text-xs"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-20 px-6 lg:px-8 text-center border-t border-slate-200/50 dark:border-slate-800/50 bg-slate-50 dark:bg-[#0B1120]">
    <div className="max-w-4xl mx-auto">
      <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight">Let's build intelligence together.</h3>
      <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-xl mx-auto font-light">
        Currently seeking <strong className="font-medium text-slate-900 dark:text-white">Remote Roles</strong> and open to <strong className="font-medium text-slate-900 dark:text-white">Global Opportunities</strong> in Data, AI, and Blockchain.
      </p>
      
      <div className="flex justify-center gap-6 mb-16">
        <a href="mailto:suganeshgcesalem@gmail.com" className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-purple-600 dark:hover:bg-purple-500 hover:text-white transition-all premium-shadow">
          <i className="fas fa-envelope"></i>
        </a>
        <a href="https://github.com/ragusugu" target="_blank" rel="noreferrer" className="w-12 h-12 flex items-center justify-center rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-purple-500 hover:text-purple-600 dark:hover:text-purple-500 transition-all">
          <i className="fab fa-github"></i>
        </a>
        <a href="https://linkedin.com/in/suganeshwaran-r-388205233" target="_blank" rel="noreferrer" className="w-12 h-12 flex items-center justify-center rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-500 transition-all">
          <i className="fab fa-linkedin-in"></i>
        </a>
      </div>
      
      <div className="text-sm text-slate-500 dark:text-slate-400">
        <p className="font-medium mb-1">Suganeshwaran R.</p>
        <p className="font-light">Architecting Data • India • Worldwide</p>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  
  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  return (
    <div className="min-h-screen selection:bg-blue-100 selection:text-blue-900 dark:selection:bg-blue-900/50 dark:selection:text-blue-100 flex flex-col font-sans">
      <GridBackground />
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <main className="flex-1">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
      </main>
      <Footer />
    </div>
  );
}
