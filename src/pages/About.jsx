import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ExternalLink, Building2, User, CheckCircle, Code2, Globe, Smartphone, Layers } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const skills = [
  { name: 'React.js', level: 92 },
  { name: 'Node.js', level: 88 },
  { name: 'MongoDB', level: 85 },
  { name: 'Express.js', level: 87 },
  { name: 'Tailwind CSS', level: 93 },
  { name: 'TypeScript', level: 78 },
];

const testimonials = [
  {
    name: 'Arjun Mehta',
    role: 'Startup Founder, TechVentures',
    quote: "Balaji delivered our eCommerce platform ahead of schedule. His MERN stack expertise and attention to detail made the entire process seamless. Highly recommend.",
    avatar: 'AM',
  },
  {
    name: 'Priya Sharma',
    role: 'Product Manager, CloudSoft',
    quote: "Clean code, responsive design, and excellent communication. Balaji transformed our outdated UI into a modern, performant web app. Outstanding work!",
    avatar: 'PS',
  },
  {
    name: 'Ravi Krishnan',
    role: 'CEO, DigitalEdge',
    quote: "We hired Balaji for a full-stack project and he exceeded every expectation. The MongoDB integration and React dashboard he built run flawlessly.",
    avatar: 'RK',
  },
  {
    name: 'Nisha Patel',
    role: 'Freelance Designer',
    quote: "A pleasure to collaborate with. Balaji's ability to translate designs into pixel-perfect React components is unmatched. Will definitely work together again.",
    avatar: 'NP',
  },
];

// Live project links — open in new tab
const projects = [
  {
    label: 'AmigoTech Solutions',
    desc: 'Our company portfolio — tech training & software development',
    url: 'https://amigotech-solutions-skpn.vercel.app/',
    icon: <Building2 size={18} />,
    color: 'bg-blue-600 hover:bg-blue-700',
  },
  {
    label: 'Lovely Saloon',
    desc: 'Salon website built for a local business client',
    url: 'https://lovely-saloon-u45w.vercel.app/',
    icon: <Globe size={18} />,
    color: 'bg-rose-500 hover:bg-rose-600',
  },
  {
    label: 'My Portfolio',
    desc: 'Personal developer portfolio showcasing all my work',
    url: 'https://balaji-new-protfolio.vercel.app/',
    icon: <User size={18} />,
    color: 'bg-accent hover:bg-green-600',
  },
];

const companyServices = [
  { icon: <Code2 size={20} />, title: 'Software Development', desc: 'Custom web & mobile applications built with modern stacks' },
  { icon: <Layers size={20} />, title: 'Future Developers Training', desc: 'Hands-on coding bootcamps and mentorship programs for students' },
  { icon: <Smartphone size={20} />, title: 'UI/UX Design', desc: 'Beautiful, user-centric interfaces that convert visitors into customers' },
  { icon: <Globe size={20} />, title: 'Digital Solutions', desc: 'End-to-end digital transformation for businesses of all sizes' },
];

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16">

        {/* ── Personal Hero ── */}
        <div className="bg-primary text-white py-20">
          <div className="page-container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <p className="font-mono text-xs text-accent uppercase tracking-widest mb-4">Full-Stack Developer · CSE Student</p>
                <h1 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
                  Hi, I'm Balaji<br />
                  <span className="text-accent">Maharajan</span>
                </h1>
                <p className="text-slate-400 font-body leading-relaxed mb-4 max-w-md">
                  A passionate MERN stack developer building scalable web applications with clean code and
                  exceptional user experiences. CGPA 8.0 · Graduating Nov 2026 · 200+ LeetCode problems solved.
                </p>
                <p className="text-slate-500 font-body text-sm leading-relaxed mb-8 max-w-md">
                  Co-founder at <span className="text-accent font-semibold">AmigoTech Solutions</span> — building future developers and delivering software solutions.
                </p>
                <div className="flex items-center flex-wrap gap-3">
                  <a href="https://github.com/Balaji01725" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2.5 text-sm font-body transition-colors">
                    <Github size={15} /> GitHub
                  </a>
                  <a href="https://linkedin.com/in/balaji017" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-[#0077B5] hover:bg-[#006399] text-white px-4 py-2.5 text-sm font-body transition-colors">
                    <Linkedin size={15} /> LinkedIn
                  </a>
                  <a href="mailto:balajimaharajan017@gmail.com"
                    className="flex items-center gap-2 bg-accent hover:bg-green-600 text-white px-4 py-2.5 text-sm font-body transition-colors">
                    <Mail size={15} /> Email Me
                  </a>
                </div>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="grid grid-cols-2 gap-4"
              >
                {[
                  { value: '2+', label: 'Years Experience' },
                  { value: '30+', label: 'Projects Delivered' },
                  { value: '200+', label: 'LeetCode Problems' },
                  { value: '8.0', label: 'CGPA' },
                ].map((stat, i) => (
                  <div key={i} className="bg-slate-800/50 border border-slate-700 p-6 text-center">
                    <p className="font-display text-3xl font-bold text-accent mb-1">{stat.value}</p>
                    <p className="text-xs text-slate-400 font-mono uppercase tracking-wide">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>

        {/* ── Live Projects ── */}
        <div className="page-container py-16">
          <div className="text-center mb-10">
            <p className="font-mono text-xs text-accent uppercase tracking-widest mb-3">Live Work</p>
            <h2 className="font-display text-3xl font-bold text-primary">My Projects</h2>
            <p className="text-slate-500 text-sm font-body mt-2">Click any card to view the live site in a new tab</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-3xl mx-auto">
            {projects.map((p, i) => (
              <motion.a
                key={p.label}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="card p-5 flex flex-col gap-3 group cursor-pointer"
              >
                <div className={`w-10 h-10 flex items-center justify-center text-white rounded-sm transition-all duration-200 ${p.color}`}>
                  {p.icon}
                </div>
                <div>
                  <h3 className="font-display font-semibold text-primary text-sm mb-1">{p.label}</h3>
                  <p className="text-xs text-slate-500 font-body leading-relaxed">{p.desc}</p>
                </div>
                <div className="flex items-center gap-1 text-xs font-mono text-slate-400 group-hover:text-accent transition-colors mt-auto">
                  <ExternalLink size={12} /> View Live
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        {/* ── AmigoTech Company Section ── */}
        <div className="bg-primary text-white py-16">
          <div className="page-container">
            <div className="text-center mb-12">
              <p className="font-mono text-xs text-accent uppercase tracking-widest mb-3">Our Company</p>
              <h2 className="font-display text-3xl font-bold text-white mb-3">AmigoTech Solutions</h2>
              <p className="text-slate-400 font-body max-w-xl mx-auto text-sm leading-relaxed">
                We are a software development company with a mission to build the next generation of developers
                while delivering real-world tech solutions to businesses.
              </p>
              <a
                href="https://amigotech-solutions-skpn.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-5 bg-accent hover:bg-green-600 text-white px-5 py-2.5 text-sm font-body transition-colors"
              >
                <ExternalLink size={15} /> Visit AmigoTech
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {companyServices.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-slate-800/50 border border-slate-700 p-5 hover:border-accent/40 transition-colors duration-300"
                >
                  <div className="w-10 h-10 bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-4">
                    {s.icon}
                  </div>
                  <h3 className="font-display font-semibold text-white text-sm mb-2">{s.title}</h3>
                  <p className="text-xs text-slate-400 font-body leading-relaxed">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Skills ── */}
        <div className="page-container py-16">
          <div className="text-center mb-12">
            <p className="font-mono text-xs text-accent uppercase tracking-widest mb-3">Expertise</p>
            <h2 className="font-display text-3xl font-bold text-primary">Technical Skills</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="space-y-2"
              >
                <div className="flex justify-between items-center">
                  <span className="font-body font-medium text-sm text-primary">{skill.name}</span>
                  <span className="font-mono text-xs text-slate-400">{skill.level}%</span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 0.8, delay: i * 0.08 + 0.3 }}
                    className="h-full bg-accent rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Testimonials ── */}
        <div className="bg-slate-50 border-y border-slate-100 py-16">
          <div className="page-container">
            <div className="text-center mb-12">
              <p className="font-mono text-xs text-accent uppercase tracking-widest mb-3">Social Proof</p>
              <h2 className="font-display text-3xl font-bold text-primary">Client Testimonials</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {testimonials.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="card p-6"
                >
                  <p className="text-slate-600 font-body text-sm leading-relaxed mb-5 italic">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="font-mono text-xs text-accent font-bold">{t.avatar}</span>
                    </div>
                    <div>
                      <p className="font-body font-semibold text-sm text-primary">{t.name}</p>
                      <p className="text-xs text-slate-400">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Contact CTA ── */}
        <div className="page-container py-16 text-center">
          <p className="font-mono text-xs text-accent uppercase tracking-widest mb-3">Let's Work Together</p>
          <h2 className="font-display text-3xl font-bold text-primary mb-4">Have a project in mind?</h2>
          <p className="text-slate-500 font-body mb-8 max-w-md mx-auto">
            Available for freelance projects, collaborations, and full-time opportunities.
          </p>
          <a
            href="mailto:balajimaharajan017@gmail.com"
            className="btn-accent inline-flex items-center gap-2"
          >
            <Mail size={16} />
            Get In Touch
          </a>
        </div>

      </main>
      <Footer />
    </div>
  );
}
