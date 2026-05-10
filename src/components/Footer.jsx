import { Github, Linkedin, Mail, Code2, ExternalLink, Building2, User, Globe } from 'lucide-react';

const projectLinks = [
  {
    label: 'AmigoTech Solutions',
    url: 'https://amigotech-solutions-skpn.vercel.app/',
    icon: <Building2 size={13} />,
  },
  {
    label: 'Lovely Saloon',
    url: 'https://lovely-saloon-u45w.vercel.app/',
    icon: <Globe size={13} />,
  },
  {
    label: 'My Portfolio',
    url: 'https://balaji-new-protfolio.vercel.app/',
    icon: <User size={13} />,
  },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-white mt-20">
      <div className="page-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="font-display text-2xl font-bold mb-3">BM<span className="text-accent">.</span></h3>
            <p className="text-slate-400 text-sm font-body leading-relaxed">
              Full-stack MERN developer & co-founder of AmigoTech Solutions. Building digital products that work.
            </p>
          </div>

          {/* Nav Links */}
          <div>
            <h4 className="font-mono text-xs text-accent uppercase tracking-widest mb-4">Navigation</h4>
            <div className="flex flex-col gap-2">
              {['/products', '/about', '/services', '/cart'].map(href => (
                <a key={href} href={href} className="text-sm text-slate-400 hover:text-white transition-colors font-body capitalize">
                  {href.replace('/', '') || 'Shop'}
                </a>
              ))}
            </div>
          </div>

          {/* Live Projects */}
          <div>
            <h4 className="font-mono text-xs text-accent uppercase tracking-widest mb-4">Live Projects</h4>
            <div className="flex flex-col gap-2.5">
              {projectLinks.map(p => (
                <a
                  key={p.label}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors group"
                >
                  <span className="text-slate-500 group-hover:text-accent transition-colors">{p.icon}</span>
                  {p.label}
                  <ExternalLink size={11} className="text-slate-600 group-hover:text-accent transition-colors ml-auto" />
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-mono text-xs text-accent uppercase tracking-widest mb-4">Connect</h4>
            <div className="flex flex-col gap-3">
              <a href="mailto:balajimaharajan017@gmail.com" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                <Mail size={13} /> balajimaharajan017@gmail.com
              </a>
              <a href="https://github.com/Balaji01725" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                <Github size={13} /> github.com/Balaji01725
              </a>
              <a href="https://linkedin.com/in/balaji017" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                <Linkedin size={13} /> linkedin.com/in/balaji017
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500 font-mono">© {new Date().getFullYear()} Balaji Maharajan · AmigoTech Solutions</p>
          <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
            <Code2 size={13} className="text-accent" /> Built with React + Vite + Tailwind
          </div>
        </div>
      </div>
    </footer>
  );
}
