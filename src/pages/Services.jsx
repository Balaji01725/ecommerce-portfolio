import { motion } from 'framer-motion';
import { Code2, Palette, Database, Smartphone, Zap, ShieldCheck, ArrowRight, CheckCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: <Code2 size={28} />,
    title: 'MERN Stack Development',
    description: 'End-to-end web applications using MongoDB, Express.js, React, and Node.js. Scalable, maintainable, and production-ready.',
    features: ['REST API Development', 'MongoDB Schema Design', 'JWT Authentication', 'Real-time with Socket.io'],
    price: 'From ₹15,000',
  },
  {
    icon: <Palette size={28} />,
    title: 'UI/UX Design & Frontend',
    description: 'Pixel-perfect interfaces with Figma designs translated into React components. Responsive, accessible, and visually stunning.',
    features: ['Figma to React', 'Tailwind CSS Styling', 'Framer Motion Animations', 'Mobile-first Design'],
    price: 'From ₹8,000',
  },
  {
    icon: <Database size={28} />,
    title: 'Backend & API Development',
    description: 'Robust backend systems with Express.js and MongoDB. RESTful APIs, authentication, file uploads, and integrations.',
    features: ['Express.js APIs', 'MongoDB Aggregations', 'File Upload (Multer)', 'Third-party Integrations'],
    price: 'From ₹10,000',
  },
  {
    icon: <Smartphone size={28} />,
    title: 'eCommerce Solutions',
    description: 'Custom online stores with cart, checkout, payments, admin panels, and order management — like this very portfolio!',
    features: ['Cart & Checkout', 'Payment Integration', 'Admin Dashboard', 'WhatsApp/Email Orders'],
    price: 'From ₹20,000',
  },
  {
    icon: <Zap size={28} />,
    title: 'Performance Optimization',
    description: 'Speed up your existing React or Node.js application. Lighthouse audits, code splitting, lazy loading, and caching.',
    features: ['Lighthouse Audit', 'Bundle Optimization', 'Image Optimization', 'Caching Strategy'],
    price: 'From ₹5,000',
  },
  {
    icon: <ShieldCheck size={28} />,
    title: 'Deployment & DevOps',
    description: 'Deploy your application to Vercel, Render, or AWS. CI/CD pipelines, environment configuration, and monitoring.',
    features: ['Vercel Deployment', 'MongoDB Atlas', 'Domain & SSL', 'CI/CD Pipeline'],
    price: 'From ₹3,000',
  },
];

const process = [
  { step: '01', title: 'Discovery', desc: 'We discuss your requirements, goals, and timeline.' },
  { step: '02', title: 'Design', desc: 'Wireframes and UI design for your approval before coding.' },
  { step: '03', title: 'Development', desc: 'Agile development with regular updates and demos.' },
  { step: '04', title: 'Delivery', desc: 'Testing, deployment, and post-launch support.' },
];

export default function Services() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16">
        {/* Hero */}
        <div className="bg-primary text-white py-16">
          <div className="page-container text-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <p className="font-mono text-xs text-accent uppercase tracking-widest mb-4">What I Offer</p>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-5">
                Services & Expertise
              </h1>
              <p className="text-slate-400 font-body max-w-xl mx-auto">
                From concept to deployment — I build complete digital products that work beautifully
                and scale reliably.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="page-container py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="card p-6 hover:shadow-md transition-shadow duration-300 group"
              >
                <div className="w-12 h-12 bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-5 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                  {service.icon}
                </div>
                <h3 className="font-display text-lg font-semibold text-primary mb-2">{service.title}</h3>
                <p className="text-sm text-slate-500 font-body leading-relaxed mb-4">{service.description}</p>
                <ul className="space-y-1.5 mb-5">
                  {service.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-xs text-slate-500">
                      <CheckCircle size={13} className="text-accent flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="border-t border-slate-100 pt-4">
                  <span className="font-mono font-semibold text-primary">{service.price}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Process */}
        <div className="bg-slate-50 border-y border-slate-100 py-16">
          <div className="page-container">
            <div className="text-center mb-12">
              <p className="font-mono text-xs text-accent uppercase tracking-widest mb-3">How I Work</p>
              <h2 className="font-display text-3xl font-bold text-primary">My Process</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {process.map((p, i) => (
                <motion.div
                  key={p.step}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="font-mono text-4xl font-bold text-slate-100 mb-3">{p.step}</div>
                  <h3 className="font-display font-semibold text-primary mb-2">{p.title}</h3>
                  <p className="text-sm text-slate-500 font-body">{p.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="page-container py-16 text-center">
          <h2 className="font-display text-3xl font-bold text-primary mb-4">Ready to start your project?</h2>
          <p className="text-slate-500 font-body mb-8 max-w-md mx-auto">
            Let's discuss your requirements and build something great together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:balajimaharajan017@gmail.com" className="btn-accent inline-flex items-center justify-center gap-2">
              Email Me <ArrowRight size={16} />
            </a>
            <Link to="/about" className="btn-primary inline-flex items-center justify-center gap-2">
              View Portfolio
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
