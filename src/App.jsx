import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { Code, User, ExternalLink, Mail, Send, CheckCircle2, Layout, Code2, Sparkles, Zap, PenTool, Server, Coffee, Database, GitBranch, Cloud, Triangle, Monitor, GraduationCap, Building2, Users } from 'lucide-react';
import frontOfficeImg from './assets/front_office.png';

const TwitterIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>
);

const GithubIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
);

const LinkedinIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
);
import aiAcademyImg from './assets/ai-academy.png';
import asefaImg from './assets/asefa.png';
import myCupcakeImg from './assets/mycupcake.png';

const VisitorCounter = () => {
  const [count, setCount] = useState(null);

  useEffect(() => {
    // Utilisation de CounterAPI (gratuit et simple)
    // On incrémente à chaque visite de la page
    fetch('https://api.counterapi.dev/v1/fatou-portfolio/visits/up')
      .then(res => res.json())
      .then(data => {
        if (data && data.count) {
          setCount(data.count);
        }
      })
      .catch(err => console.error("Erreur compteur:", err));
  }, []);

  if (count === null) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="inline-flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-sm border border-white rounded-full shadow-sm text-xs font-bold text-slate-500 mt-8 mb-4 hover:shadow-md transition-shadow"
    >
      <Users size={14} className="text-primary-rose" />
      <span>{count.toLocaleString()} visites</span>
    </motion.div>
  );
};

function App() {
  const [formResult, setFormResult] = React.useState("");

  const onSubmitForm = async (event) => {
    event.preventDefault();
    setFormResult("Envoi en cours...");
    const formData = new FormData(event.target);

    formData.append("access_key", import.meta.env.VITE_WEB3FORMS_ACCESS_KEY);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setFormResult("Message envoyé avec succès ! 🎉");
        event.target.reset();
      } else {
        setFormResult("Erreur lors de l'envoi.");
      }
    } catch (error) {
      setFormResult("Erreur de connexion.");
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  const mesProjets = [
    {
      titre: "Asefa Parfumerie",
      description: "Plateforme de présentation et commande pour mon business de parfums.",
      technos: ["React", "NextJs", "Tailwind CSS"],
      lienGithub: "https://github.com/faatound/asefa-parfumerie-website.git",
      lienDemo: "https://asefa-parfumerie-website-t3pr.vercel.app/",
      image: asefaImg,
    },
    {
      titre: "MyCupcake",
      description: "Une boutique en ligne gourmande pour savourer des cupcakes, muffins et brownies faits maison.",
      technos: ["React", "Vite", "Tailwind CSS"],
      lienGithub: "https://github.com/faatound/my-cupcake-site",
      lienDemo: "https://my-cupcakesn.vercel.app/",
      image: myCupcakeImg
    },
    {
      titre: "Front-office",
      description: "Site développé pour les électeurs devant parrainer un candidat.",
      technos: ["JavaScript", "Typescript", "Vite"],
      lienGithub: "https://github.com/faatound/front-office.git",
      lienDemo: null,
      image: frontOfficeImg
    },
    {
      titre: "AI academy",
      description: "Site d'apprentissage sur l'intelligence artificielle.",
      technos: ["NodeJs", "ExpressJs"],
      lienGithub: "https://github.com/faatound/AI_Academy_Express.git",
      lienDemo: null,
      image: aiAcademyImg
    }
  ];

  const mesExperiences = [
    {
      periode: "Octobre 2024 - Présent",
      entreprise: "Google Developer Groups",
      role: "Community Manager",
      description: "Gestion des réseaux sociaux (publication, planification, animation). Création de contenus pour promouvoir les événements. Mise en place de stratégies pour améliorer la visibilité et l'engagement, interaction avec la communauté et modération.",
      tags: ["COMMUNITY MANAGEMENT", "SOCIAL MEDIA", "EVENTS"]
    },
    {
      periode: "Mai 2025 - Novembre 2025",
      entreprise: "SOCIUM",
      role: "Développeur Full-Stack",
      description: "Développement d'un design system dans un SIRH et collaboration étroite avec les équipes produit pour assurer une interface unifiée.",
      tags: ["FULL-STACK", "DESIGN SYSTEM", "SIRH"]
    },
    {
      periode: "Décembre 2023 - Mai 2024",
      entreprise: "COUTURECIEL",
      role: "Développeur Front-End",
      description: "Développement d'interfaces web interactives en React. Résolution de bugs complexes et amélioration globale de l'expérience utilisateur.",
      tags: ["FRONT-END", "REACT", "UI/UX"]
    },
    {
      periode: "Septembre 2024 - Octobre 2024",
      entreprise: "SENELEC",
      role: "Développeur Full Stack",
      description: "Développement d'une interface sous Angular dédiée à la visualisation avancée de données.",
      tags: ["ANGULAR", "DATA VIZ", "FULL-STACK"]
    },
    {
      periode: "Mai 2023 - Aout 2023",
      entreprise: "ORANGE SENEGAL",
      role: "Développeur Full Stack",
      description: "Création et intégration d'une landing page entièrement responsive en utilisant le framework Next.js.",
      tags: ["NEXT.JS", "LANDING PAGE", "RESPONSIVE"]
    }
  ];

  const mesStacks = {
    frontend: [
      { name: "React", icon: <Code2 size={16} />, color: "text-[#61DAFB]" },
      { name: "Angular", icon: <Layout size={16} />, color: "text-[#DD0031]" },
      { name: "TypeScript", icon: <Code size={16} />, color: "text-[#3178C6]" },
      { name: "HTML / CSS", icon: <Layout size={16} />, color: "text-[#E34F26]" },
      { name: "Framer Motion", icon: <Sparkles size={16} />, color: "text-[#0055FF]" },
      { name: "Vite", icon: <Zap size={16} />, color: "text-[#646CFF]" },
      { name: "Figma", icon: <PenTool size={16} />, color: "text-[#F24E1E]" }
    ],
    backend: [
      { name: "Node Js", icon: <Server size={16} />, color: "text-[#339933]" },
      { name: "Express", icon: <Server size={16} />, color: "text-slate-800" },
      { name: "PHP", icon: <Code size={16} />, color: "text-[#777BB4]" },
      { name: "Java", icon: <Coffee size={16} />, color: "text-[#ED8B00]" },
      { name: "PostgresSQL", icon: <Database size={16} />, color: "text-[#336791]" },
      { name: "SQL", icon: <Database size={16} />, color: "text-[#00758F]" }
    ],
    devops: [
      { name: "Git", icon: <GitBranch size={16} />, color: "text-[#F05032]" },
      { name: "GitHub / GitLab", icon: <Code2 size={16} />, color: "text-[#FCA121]" },
      { name: "AzureDevOps", icon: <Cloud size={16} />, color: "text-[#0078D7]" },
      { name: "Vercel", icon: <Triangle size={16} />, color: "text-slate-900" },
      { name: "VS Code", icon: <Monitor size={16} />, color: "text-[#007ACC]" }
    ]
  };

  return (
    <div className="relative min-h-screen bg-bg-cream text-text-main overflow-hidden">

      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div
          animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 left-10 w-64 h-64 bg-accent-peach/30 rounded-full filter blur-3xl opacity-50"
        />
        <motion.div
          animate={{ y: [0, 40, 0], x: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-40 right-20 w-72 h-72 bg-primary-rose/10 rounded-full filter blur-3xl opacity-20"
        />
      </div>

      <div className="relative z-10">
        <nav className="flex justify-between items-center p-6 md:px-12 backdrop-blur-sm bg-white/30">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="text-xl font-bold text-primary-rose">
            Fatou Annette.
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex gap-4 md:gap-6 items-center font-medium">
            <a href="#apropos" className="hover:text-primary-rose transition-colors hidden md:block">À propos</a>
            <a href="#experiences" className="hover:text-primary-rose transition-colors hidden md:block">Expérience</a>
            <a href="#projets" className="hover:text-primary-rose transition-colors hidden md:block">Projets</a>
            <a href="#stacks" className="hover:text-primary-rose transition-colors hidden md:block">Stacks</a>
            <a href="#contact" className="hover:text-primary-rose transition-colors hidden md:block">Contact</a>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-green-100/80 backdrop-blur-sm text-green-700 rounded-full text-xs md:text-sm font-bold shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              <span className="hidden md:inline">Disponible pour de nouveaux projets</span>
              <span className="md:hidden">Disponible</span>
            </div>
          </motion.div>
        </nav>

        <main className="flex flex-col items-center justify-center text-center px-4 pt-20 pb-24">
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-3xl">
            <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl font-bold leading-tight mb-6 text-text-main tracking-tight mt-8">
              Bonjour, je suis Fatou, <br />
              <span className="text-primary-rose">créatrice d'expériences web animées</span>.
            </motion.h1>
            <motion.p variants={itemVariants} className="text-lg md:text-xl mb-10 text-text-main opacity-80">
              Je transforme des idées en interfaces douces, intuitives et performantes avec React.
            </motion.p>
            <motion.div variants={itemVariants} className="flex justify-center">
              <motion.a href="#projets" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block bg-primary-rose text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
                Voir mes créations
              </motion.a>
            </motion.div>
          </motion.div>
        </main>

        <section id="apropos" className="px-6 md:px-12 pt-8 pb-20 max-w-6xl mx-auto w-full">
          <div className="mb-12 md:mb-16 text-left">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold drop-shadow-sm mb-2"
            >
              <span className="text-slate-900">À </span>
              <span className="text-primary-rose">Propos</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-slate-500 font-medium uppercase tracking-widest text-xs md:text-sm"
            >
              qui suis-je ?
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white/60 backdrop-blur-md p-8 rounded-[2rem] border border-white shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] flex flex-col items-center text-center hover:-translate-y-2 transition-all group">
              <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center mb-6 text-pink-500 group-hover:scale-110 transition-transform">
                <GraduationCap size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Formation</h3>
              <p className="text-slate-600 font-medium">Master 1 en Génie Logiciel et Systèmes d'Informations</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-white/60 backdrop-blur-md p-8 rounded-[2rem] border border-white shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] flex flex-col items-center text-center hover:-translate-y-2 transition-all group">
              <div className="w-16 h-16 rounded-full bg-[#93c5fd]/30 flex items-center justify-center mb-6 text-blue-500 group-hover:scale-110 transition-transform">
                <Layout size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">+6 App Web</h3>
              <p className="text-slate-600 font-medium">Développement de plus de 6 applications web complètes et interactives</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="bg-white/60 backdrop-blur-md p-8 rounded-[2rem] border border-white shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] flex flex-col items-center text-center hover:-translate-y-2 transition-all group">
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-6 text-emerald-500 group-hover:scale-110 transition-transform">
                <Building2 size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">+3 ans</h3>
              <p className="text-slate-600 font-medium text-sm">D'expérience professionnelle complète dans la tech.</p>
            </motion.div>
          </div>
        </section>

        <section id="experiences" className="px-6 md:px-12 py-20 max-w-6xl mx-auto w-full">
          <div className="mb-16 md:mb-20 text-left border-b border-primary-rose/20 pb-6">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-primary-rose font-bold uppercase tracking-widest text-xs md:text-sm mb-2"
            >
              Parcours & Évolution
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 tracking-tight"
            >
              Expérience Professionnelle
            </motion.h2>
          </div>

          <div className="flex flex-col gap-12 md:gap-16">
            {mesExperiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col md:flex-row gap-6 md:gap-12 items-start group"
              >
                {/* Left Column : Date, Company, Role */}
                <div className="md:w-1/3 shrink-0 md:pt-4">
                  <p className="text-slate-400 font-bold uppercase tracking-wider text-xs mb-3">{exp.periode}</p>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-slate-800 mb-1 leading-snug group-hover:text-primary-rose transition-colors">{exp.entreprise}</h3>
                  <p className="text-primary-rose font-medium text-sm md:text-base italic">{exp.role}</p>
                </div>

                {/* Right Column : Description, Tags */}
                <div className="md:w-2/3 flex flex-col bg-white/50 p-6 md:p-8 rounded-[2rem] border border-white shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] backdrop-blur-sm hover:-translate-y-1 transition-transform cursor-default">
                  <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-6">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {exp.tags.map((tag, i) => (
                      <span key={i} className="text-[10px] md:text-xs font-bold text-slate-500 bg-slate-100/80 px-3 py-1.5 rounded-md tracking-wider border border-slate-200/50">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="projets" className="px-6 md:px-12 py-20 max-w-6xl mx-auto">
          <div className="mb-12 md:mb-16 text-left">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold drop-shadow-sm mb-2"
            >
              <span className="text-slate-900">Mes </span>
              <span className="text-primary-rose">Projets</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-slate-500 font-medium uppercase tracking-widest text-xs md:text-sm"
            >
              voici les plus impactants
            </motion.p>
          </div>

          <div className="flex flex-col gap-12">
            {/* Projets Phares */}
            {mesProjets.filter(p => ["Asefa Parfumerie", "MyCupcake"].includes(p.titre)).map((projet, index) => (
              <motion.div key={`phare-${index}`} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative w-full rounded-[2.5rem] overflow-hidden bg-white/70 backdrop-blur-md border border-white shadow-xl flex flex-col md:flex-row group min-h-[450px]">
                {/* Content Left */}
                <div className="relative z-10 flex flex-col justify-center p-8 md:p-12 md:w-3/5 text-left">
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-800 mb-4 leading-tight tracking-tight">
                    {projet.titre}
                  </h3>
                  <p className="text-slate-600 font-medium text-base md:text-lg mb-8 max-w-xl leading-relaxed">
                    {projet.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {projet.technos.map((tech, i) => (
                      <span key={i} className="text-xs font-bold text-slate-600 px-4 py-1.5 bg-white/70 border border-white backdrop-blur-sm rounded-lg shadow-sm">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-4 mt-auto">
                    {projet.lienDemo && (
                      <a href={projet.lienDemo} target="_blank" rel="noreferrer" aria-label={`Voir la démo de ${projet.titre}`} className="px-6 py-3 rounded-xl bg-primary-rose hover:bg-opacity-90 border border-transparent shadow-md hover:shadow-lg hover:shadow-primary-rose/30 text-white text-sm font-bold transition-all flex items-center gap-2">
                        Démo
                      </a>
                    )}
                    <a href={projet.lienGithub} target="_blank" rel="noreferrer" aria-label={`Voir le code source de ${projet.titre}`} className="px-6 py-3 rounded-xl bg-white/50 hover:bg-white border border-white text-slate-700 text-sm font-bold shadow-sm hover:shadow transition-all flex items-center gap-2">
                      Code source
                    </a>
                  </div>
                </div>

                {/* Content Right (Image Showcase) */}
                <div className="relative z-10 flex w-full md:w-2/5 p-8 pt-0 md:pt-8 items-center justify-center pointer-events-none mt-auto md:mt-0">
                  <div className="w-full rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-white/80 transform rotate-2 group-hover:rotate-0 group-hover:scale-105 transition-all duration-500 bg-white mb-6 md:mb-0">
                    <div className="h-6 bg-slate-100/80 w-full border-b border-slate-200/50 flex items-center px-3 gap-1.5 shrink-0 backdrop-blur-md">
                      <div className="w-2 h-2 rounded-full bg-[#ff5f56]"></div>
                      <div className="w-2 h-2 rounded-full bg-[#ffbd2e]"></div>
                      <div className="w-2 h-2 rounded-full bg-[#27c93f]"></div>
                    </div>
                    <img src={projet.image} alt={projet.titre} className="w-full h-auto object-cover object-top" />
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Autres Projets */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
              {mesProjets.filter(p => !["Asefa Parfumerie", "MyCupcake"].includes(p.titre)).map((projet, index) => (
                <motion.div key={`autre-${index}`} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.2 }} whileHover={{ y: -10 }} className="bg-white/70 backdrop-blur-md rounded-[2rem] shadow-sm hover:shadow-xl transition-all border border-white flex flex-col overflow-hidden">
                  {projet.image && (
                    <div className="w-full relative shrink-0 p-4 bg-bg-cream/50 border-b border-white/50">
                      <div className="w-full h-48 md:h-60 rounded-xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-white/80 bg-slate-100 flex flex-col group relative">
                        {/* Browser Top Bar */}
                        <div className="h-8 bg-white/90 backdrop-blur-md w-full border-b border-white/60 flex items-center px-3 gap-1.5 shrink-0 z-10 relative">
                          <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]"></div>
                          <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]"></div>
                          <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></div>
                          <div className="absolute left-1/2 -translate-x-1/2 flex items-center bg-slate-100 rounded-md px-4 py-0.5 text-[10px] text-slate-400 font-medium border border-slate-200">
                            {projet.titre.toLowerCase().replace(/\s+/g, '-')}.com
                          </div>
                        </div>
                        {/* Image container */}
                        <div className="relative w-full h-full overflow-hidden">
                          <img src={projet.image} alt={projet.titre} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700" />
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="p-8 flex flex-col flex-grow">
                    <h3 className="text-2xl font-bold text-primary-rose mb-3">{projet.titre}</h3>
                    <p className="text-text-main opacity-80 mb-6">{projet.description}</p>
                    <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                      {projet.technos.map((tech, i) => (
                        <span key={i} className="text-xs font-semibold bg-accent-peach/50 text-text-main px-3 py-1 rounded-full">{tech}</span>
                      ))}
                    </div>
                    <div className="flex gap-4">
                      <a href={projet.lienGithub} target="_blank" rel="noreferrer" aria-label={`Voir le code source de ${projet.titre}`} className="flex items-center gap-2 text-sm font-semibold bg-bg-cream px-4 py-2 rounded-full hover:bg-accent-peach transition-colors">
                        <Code size={16} /> Code
                      </a>
                      {projet.lienDemo && (
                        <a href={projet.lienDemo} target="_blank" rel="noreferrer" aria-label={`Voir la démo live de ${projet.titre}`} className="flex items-center gap-2 text-sm font-semibold bg-primary-rose text-white px-4 py-2 rounded-full hover:bg-opacity-90 transition-colors">
                          <ExternalLink size={16} /> Démo Live
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="stacks" className="py-20 w-full overflow-hidden flex flex-col gap-12">
          <div className="mb-8 text-left px-6 md:px-12 max-w-6xl mx-auto w-full">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold drop-shadow-sm"
            >
              <span className="text-slate-900">Mes </span>
              <span className="text-primary-rose">Stacks & Outils</span>
            </motion.h2>
          </div>

          {/* Marquee (Top row) */}
          <div className="relative flex overflow-hidden w-full group mb-4">
            <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-bg-cream z-10 pointer-events-none opacity-50"></div>
            <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-bg-cream z-10 pointer-events-none opacity-50"></div>
            <div className="flex w-max flex-nowrap gap-12 animate-marquee pause-on-hover py-4 pl-6 opacity-90">
              {[...mesStacks.frontend, ...mesStacks.backend, ...mesStacks.devops, ...mesStacks.frontend, ...mesStacks.backend, ...mesStacks.devops, ...mesStacks.frontend, ...mesStacks.backend, ...mesStacks.devops].map((stack, index) => (
                <div key={index} className="flex items-center gap-3 shrink-0 text-slate-700 font-bold text-lg px-4 hover:scale-105 transition-all cursor-pointer">
                  <span className={`${stack.color}`}>{stack.icon}</span> {stack.name}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto px-6 md:px-12 w-full">
            {/* FRONTEND */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-pink-100/40 backdrop-blur-sm p-8 md:p-10 rounded-[2rem] border border-white shadow-sm flex flex-col">
              <div className="flex items-center gap-2 mb-8">
                <span className="w-2.5 h-2.5 rounded-full bg-pink-400"></span>
                <h3 className="text-xs tracking-widest font-bold text-gray-500 uppercase">Frontend</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {mesStacks.frontend.map((stack, index) => (
                  <div key={index} className="bg-white px-4 py-2.5 rounded-xl shadow-sm text-sm font-semibold text-slate-700 transition-all hover:-translate-y-1 hover:shadow-md cursor-pointer">
                    {stack.name}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* BACKEND */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-rose-100/40 backdrop-blur-sm p-8 md:p-10 rounded-[2rem] border border-white shadow-sm flex flex-col">
              <div className="flex items-center gap-2 mb-8">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
                <h3 className="text-xs tracking-widest font-bold text-gray-500 uppercase">Backend</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {mesStacks.backend.map((stack, index) => (
                  <div key={index} className="bg-white px-4 py-2.5 rounded-xl shadow-sm text-sm font-semibold text-slate-700 transition-all hover:-translate-y-1 hover:shadow-md cursor-pointer">
                    {stack.name}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* DEVOPS */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="bg-fuchsia-100/40 backdrop-blur-sm p-8 md:p-10 rounded-[2rem] border border-white shadow-sm flex flex-col">
              <div className="flex items-center gap-2 mb-8">
                <span className="w-2.5 h-2.5 rounded-full bg-fuchsia-400"></span>
                <h3 className="text-xs tracking-widest font-bold text-gray-500 uppercase">Outils & DevOps</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {mesStacks.devops.map((stack, index) => (
                  <div key={index} className="bg-white px-4 py-2.5 rounded-xl shadow-sm text-sm font-semibold text-slate-700 transition-all hover:-translate-y-1 hover:shadow-md cursor-pointer">
                    {stack.name}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section id="contact" className="px-6 md:px-12 py-20 max-w-6xl mx-auto flex flex-col items-center">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3 bg-white/60 backdrop-blur-xl p-8 md:p-12 rounded-[2.5rem] shadow-lg border border-white flex flex-col"
            >
              <motion.h2
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="text-4xl md:text-5xl font-bold text-center mb-8 drop-shadow-sm"
              >
                <span className="text-slate-900">Travaillons </span>
                <span className="text-primary-rose">ensemble</span>
              </motion.h2>
              <p className="text-center text-text-main opacity-80 mb-10 max-w-xl mx-auto">
                Un projet en tête ou simplement envie de discuter ? Laissez-moi vos informations et je vous recontacterai très vite !
              </p>

              <form className="flex flex-col gap-6 flex-grow" onSubmit={onSubmitForm}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-text-main ml-2">Nom complet</label>
                    <input type="text" name="name" required placeholder="Votre nom" className="px-6 py-4 bg-white/50 rounded-2xl border border-white shadow-inner focus:outline-none focus:ring-2 focus:ring-primary-rose/50 transition-all placeholder:text-gray-400" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-text-main ml-2">Email</label>
                    <input type="email" name="email" required placeholder="votre@email.com" className="px-6 py-4 bg-white/50 rounded-2xl border border-white shadow-inner focus:outline-none focus:ring-2 focus:ring-primary-rose/50 transition-all placeholder:text-gray-400" />
                  </div>
                </div>
                <div className="flex flex-col gap-2 mt-auto">
                  <label className="text-sm font-semibold text-text-main ml-2">Message</label>
                  <textarea rows="4" name="message" required placeholder="Parlez-moi de votre projet..." className="px-6 py-4 bg-white/50 rounded-2xl border border-white shadow-inner focus:outline-none focus:ring-2 focus:ring-primary-rose/50 transition-all placeholder:text-gray-400 resize-none"></textarea>
                </div>

                {formResult && (
                  <p className={`text-center font-bold text-sm ${formResult.includes("succès") ? "text-emerald-600" : "text-primary-rose"}`}>
                    {formResult}
                  </p>
                )}

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-2 w-full bg-primary-rose text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg hover:shadow-primary-rose/30 transition-all group text-lg"
                >
                  Envoyer le message <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </motion.button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2 bg-white/70 backdrop-blur-xl p-8 md:p-12 rounded-[2.5rem] shadow-lg border border-white flex flex-col items-center text-center justify-center"
            >
              <div className="w-24 h-24 bg-white rounded-[2rem] flex items-center justify-center text-primary-rose mb-8 shadow-sm border border-white/80 rotate-3 hover:rotate-0 transition-transform cursor-pointer">
                <User size={40} className="drop-shadow-sm" />
              </div>
              <h3 className="text-3xl font-extrabold text-slate-800 mb-4 drop-shadow-sm">Mes réseaux</h3>
              <p className="text-slate-600 font-medium mb-10 text-lg">
                Retrouvez-moi sur mes plateformes pour suivre mon travail et mes actualités.
              </p>

              <div className="flex gap-4">
                <a href="https://www.linkedin.com/in/fatou-fall-ndiaye-114246299/" target="_blank" rel="noreferrer" className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-md hover:shadow-lg hover:-translate-y-2 transition-all duration-300 border border-white/80">
                  <LinkedinIcon size={28} />
                </a>
                <a href="https://github.com/faatound?tab=repositories" target="_blank" rel="noreferrer" className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-slate-800 shadow-md hover:shadow-lg hover:-translate-y-2 transition-all duration-300 border border-white/80">
                  <GithubIcon size={28} />
                </a>
                <a href="https://x.com/bint_annette" target="_blank" rel="noreferrer" className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-sky-500 shadow-md hover:shadow-lg hover:-translate-y-2 transition-all duration-300 border border-white/80">
                  <TwitterIcon size={28} />
                </a>
              </div>
            </motion.div>
          </div>
          <VisitorCounter />
        </section>
        <Analytics />
      </div>
    </div>
  );
}

export default App;