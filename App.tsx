/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Hammer, 
  Cpu, 
  DoorOpen, 
  Trees, 
  Home, 
  Armchair, 
  PenTool, 
  ClipboardList, 
  Layout, 
  Phone, 
  Mail, 
  MapPin, 
  Menu, 
  X, 
  ChevronRight,
  Star,
  CheckCircle2,
  Instagram,
  Facebook,
  Twitter,
  MessageSquare,
  Send,
  Bot
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";

// --- Types ---
interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
}

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
}

// --- Constants ---
const SERVICES: Service[] = [
  {
    id: 'door-design',
    title: 'Door Designing',
    description: 'Custom architectural door designs tailored to your home\'s aesthetic, from traditional to modern styles.',
    icon: <PenTool className="w-6 h-6" />,
  },
  {
    id: 'door-mfg',
    title: 'Door Manufacturing',
    description: 'High-quality manufacturing using premium wood species and precision techniques for durability and beauty.',
    icon: <DoorOpen className="w-6 h-6" />,
  },
  {
    id: 'wood-supply',
    title: 'Wood Supply',
    description: 'Sourcing and providing high-grade timber for various construction and woodworking needs.',
    icon: <Trees className="w-6 h-6" />,
  },
  {
    id: 'cnc-carving',
    title: 'CNC Wood Carving',
    description: 'Intricate 2D and 3D carvings using state-of-the-art CNC technology for unmatched precision.',
    icon: <Cpu className="w-6 h-6" />,
  },
  {
    id: 'custom-furniture',
    title: 'Custom Furniture',
    description: 'Bespoke furniture pieces designed and crafted to fit your specific space and functional requirements.',
    icon: <Armchair className="w-6 h-6" />,
  },
  {
    id: 'apartment-works',
    title: 'Apartment Wood Works',
    description: 'Comprehensive wood solutions for residential complexes, including wardrobes, kitchens, and paneling.',
    icon: <Home className="w-6 h-6" />,
  },
  {
    id: 'name-boards',
    title: 'Wooden Name Boards',
    description: 'Elegant, custom-carved name boards for homes and offices that make a lasting first impression.',
    icon: <Layout className="w-6 h-6" />,
  },
  {
    id: 'interior-design',
    title: 'Interior Wood Design',
    description: 'Transforming interiors with decorative wood elements, ceiling designs, and wall treatments.',
    icon: <ClipboardList className="w-6 h-6" />,
  },
  {
    id: 'wood-crafts',
    title: 'Wood Crafts',
    description: 'Small-scale artistic wood creations and decorative items for gifting or home decor.',
    icon: <Hammer className="w-6 h-6" />,
  },
];

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Suresh Kumar',
    role: 'Homeowner',
    content: 'The CNC carving on our main door is absolutely stunning. JD Wood tech\'s attention to detail is remarkable.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Anitha Reddy',
    role: 'Interior Designer',
    content: 'I\'ve worked with many woodworkers, but the precision of JD Wood tech & CNC is on another level. Highly recommended!',
    rating: 5,
  },
  {
    id: 3,
    name: 'Ravi Teja',
    role: 'Apartment Manager',
    content: 'They handled the entire wood work for our new apartment complex. Timely delivery and excellent quality.',
    rating: 4,
  },
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-stone-900/95 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-amber-500 tracking-tighter">JD WOOD TECH</span>
            <span className="ml-2 text-sm font-light text-stone-300 uppercase tracking-widest hidden sm:block">& CNC</span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-stone-300 hover:text-amber-500 px-3 py-2 text-sm font-medium transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                className="bg-amber-600 hover:bg-amber-700 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-lg shadow-amber-900/20"
              >
                Get a Quote
              </a>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-stone-300 hover:text-white p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-stone-900 border-b border-stone-800"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-stone-300 hover:text-amber-500 block px-3 py-4 text-base font-medium border-b border-stone-800/50"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden bg-stone-950">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1581447100595-3a8135973468?auto=format&fit=crop&q=80&w=2000" 
          alt="Woodworking Workshop" 
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center space-x-2 bg-amber-600/10 border border-amber-600/20 px-3 py-1 rounded-full mb-6">
            <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></span>
            <span className="text-amber-500 text-xs font-bold uppercase tracking-widest">Master Craftsmanship</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            Precision <span className="text-amber-500 italic font-serif">Woodworking</span> & CNC Excellence
          </h1>
          <p className="text-lg text-stone-400 mb-10 leading-relaxed">
            JD Wood tech & CNC brings your visions to life with high-quality custom doors, 
            intricate carvings, and bespoke furniture crafted with modern technology and traditional skill.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#contact" 
              className="px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-bold text-center transition-all flex items-center justify-center group"
            >
              Start Your Project
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#services" 
              className="px-8 py-4 bg-stone-800 hover:bg-stone-700 text-white rounded-xl font-bold text-center transition-all"
            >
              Explore Services
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-stone-500 hidden md:block"
      >
        <div className="w-6 h-10 border-2 border-stone-700 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-stone-500 rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=1000" 
                alt="Woodworking Tools" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-amber-600 text-white p-8 rounded-3xl shadow-xl hidden sm:block">
              <div className="text-4xl font-bold mb-1">15+</div>
              <div className="text-sm font-medium uppercase tracking-widest opacity-80">Years of Experience</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold text-amber-600 uppercase tracking-[0.3em] mb-4">Our Story</h2>
            <h3 className="text-4xl font-bold text-stone-900 mb-6 leading-tight">
              Crafting Excellence Under the Leadership of <span className="text-amber-600">P. Nagababu</span>
            </h3>
            <p className="text-stone-600 mb-6 leading-relaxed">
              JD Wood tech & CNC is more than just a workshop; it's a hub of creativity and precision. 
              Founded by P. Nagababu, our company has grown from a small local workshop into a premier 
              destination for high-quality woodworking and CNC services.
            </p>
            <p className="text-stone-600 mb-8 leading-relaxed">
              We specialize in blending traditional craftsmanship with modern CNC technology. Whether it's 
              designing a grand entrance door for a luxury home or providing comprehensive wood solutions 
              for large-scale apartment projects, our focus remains on quality materials and meticulous 
              attention to detail.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-10">
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="text-amber-600 w-6 h-6 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-stone-900">Quality Materials</h4>
                  <p className="text-sm text-stone-500">Premium teak and hardwoods</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="text-amber-600 w-6 h-6 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-stone-900">CNC Precision</h4>
                  <p className="text-sm text-stone-500">Intricate 3D carving tech</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-stone-100 rounded-2xl border-l-4 border-amber-600">
              <p className="italic text-stone-700 mb-4">
                "Our mission is to transform raw wood into timeless pieces of art that enhance the beauty 
                and functionality of every space we touch."
              </p>
              <div className="font-bold text-stone-900">— P. Nagababu, Owner</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-24 bg-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold text-amber-500 uppercase tracking-[0.3em] mb-4">What We Do</h2>
          <h3 className="text-4xl font-bold text-white mb-6">Our Specialized Services</h3>
          <div className="w-20 h-1 bg-amber-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-stone-800/50 border border-stone-700 p-8 rounded-3xl hover:bg-stone-800 transition-all group"
            >
              <div className="w-14 h-14 bg-amber-600/10 rounded-2xl flex items-center justify-center text-amber-500 mb-6 group-hover:bg-amber-600 group-hover:text-white transition-all">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-white mb-4">{service.title}</h4>
              <p className="text-stone-400 leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const features = [
    { title: 'Skilled Craftsmanship', desc: 'Decades of experience in traditional woodworking techniques.' },
    { title: 'Modern Technology', desc: 'Advanced CNC machinery for complex and precise carvings.' },
    { title: 'Quality Materials', desc: 'We only use the finest seasoned wood for long-lasting results.' },
    { title: 'Custom Solutions', desc: 'Every project is tailored to the client\'s specific needs and style.' },
  ];

  return (
    <section className="py-24 bg-stone-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold text-amber-600 uppercase tracking-[0.3em] mb-4">Excellence</h2>
            <h3 className="text-4xl font-bold text-stone-900 mb-8">Why Choose JD Wood tech?</h3>
            <div className="space-y-8">
              {features.map((f, i) => (
                <div key={i} className="flex space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-amber-600 border border-stone-200">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-stone-900 mb-1">{f.title}</h4>
                    <p className="text-stone-500">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-lg">
                  <img src="https://images.unsplash.com/photo-1544413647-ad5426090723?auto=format&fit=crop&q=80&w=600" alt="Wood Texture" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="aspect-square rounded-3xl overflow-hidden shadow-lg">
                  <img src="https://images.unsplash.com/photo-1589939705384-5185138a047a?auto=format&fit=crop&q=80&w=600" alt="Workshop" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="aspect-square rounded-3xl overflow-hidden shadow-lg">
                  <img src="https://images.unsplash.com/photo-1622737133809-d95047b9e673?auto=format&fit=crop&q=80&w=600" alt="CNC Machine" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-lg">
                  <img src="https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&q=80&w=600" alt="Finished Product" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-amber-600/5 rounded-full blur-3xl"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 bg-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-amber-500 uppercase tracking-[0.3em] mb-4">Testimonials</h2>
          <h3 className="text-4xl font-bold text-white mb-6">What Our Clients Say</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <motion.div
              key={t.id}
              whileHover={{ y: -10 }}
              className="bg-stone-800 p-8 rounded-3xl border border-stone-700 relative"
            >
              <div className="flex mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
                ))}
              </div>
              <p className="text-stone-300 italic mb-8 leading-relaxed">"{t.content}"</p>
              <div>
                <h4 className="text-white font-bold">{t.name}</h4>
                <p className="text-stone-500 text-sm">{t.role}</p>
              </div>
              <div className="absolute top-8 right-8 text-stone-700 opacity-20">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 8.89543 14.017 10V12M3.017 21L3.017 18C3.017 16.8954 3.91243 16 5.017 16H8.017C8.56928 16 9.017 15.5523 9.017 15V9C9.017 8.44772 8.56928 8 8.017 8H5.017C3.91243 8 3.017 8.89543 3.017 10V12" /></svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Door Designing',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', phone: '', email: '', service: 'Door Designing', message: '' });
      } else {
        throw new Error(data.error || 'Failed to send message');
      }
    } catch (error) {
      console.error("Contact Form Error:", error);
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold text-amber-600 uppercase tracking-[0.3em] mb-4">Contact Us</h2>
            <h3 className="text-4xl font-bold text-stone-900 mb-8">Let's Discuss Your Next Woodwork Project</h3>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-center space-x-6">
                <div className="w-14 h-14 bg-stone-100 rounded-2xl flex items-center justify-center text-amber-600">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-stone-500 font-medium uppercase tracking-widest">Call Us</p>
                  <p className="text-xl font-bold text-stone-900">+91 9505388123</p>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="w-14 h-14 bg-stone-100 rounded-2xl flex items-center justify-center text-amber-600">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-stone-500 font-medium uppercase tracking-widest">Email Us</p>
                  <p className="text-xl font-bold text-stone-900">sriram1908p@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="w-14 h-14 bg-stone-100 rounded-2xl flex items-center justify-center text-amber-600">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-stone-500 font-medium uppercase tracking-widest">Visit Workshop</p>
                  <p className="text-sm font-bold text-stone-900">IDA, Muralidhar Nagar, APIIC Colony, Rayudupalem, Ramanayyapeta, Kakinada, Andhra Pradesh 533005</p>
                </div>
              </div>
            </div>

            <div className="h-80 rounded-3xl overflow-hidden bg-stone-100 relative shadow-lg border border-stone-200">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3815.176465360654!2d82.25625!3d17.015!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a38290000000001%3A0x0!2zWDZYWCsyUEgsIElEQSwgTXVyYWxpZGhhciBOYWdhciwgQVBJSUMgQ29sb255LCBSYXl1ZHVwYWxlbSwgUmFtYW5heXlhcGV0YSwgQW5kaHJhIFByYWRlc2ggNTMzMDA1!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="JD Wood tech & CNC Location"
              ></iframe>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-stone-50 p-10 rounded-3xl border border-stone-200"
          >
            {status === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 size={40} />
                </div>
                <h4 className="text-2xl font-bold text-stone-900 mb-2">Message Sent!</h4>
                <p className="text-stone-600 mb-8">Thank you for reaching out. We'll get back to you shortly at {formData.email}.</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="px-8 py-3 bg-stone-900 text-white rounded-xl font-bold hover:bg-stone-800 transition-all"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-stone-700 uppercase tracking-wider">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe" 
                      className="w-full px-5 py-4 bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-stone-700 uppercase tracking-wider">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 00000 00000" 
                      className="w-full px-5 py-4 bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700 uppercase tracking-wider">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@example.com" 
                    className="w-full px-5 py-4 bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700 uppercase tracking-wider">Service Required</label>
                  <select 
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-5 py-4 bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all appearance-none"
                  >
                    <option>Door Designing</option>
                    <option>CNC Wood Carving</option>
                    <option>Custom Furniture</option>
                    <option>Interior Wood Design</option>
                    <option>Other Services</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700 uppercase tracking-wider">Message</label>
                  <textarea 
                    rows={4} 
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project requirements..." 
                    className="w-full px-5 py-4 bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                  ></textarea>
                </div>
                
                {status === 'error' && (
                  <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100">
                    {errorMessage}
                  </div>
                )}

                <button 
                  type="submit" 
                  disabled={status === 'loading'}
                  className="w-full py-5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-amber-900/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {status === 'loading' ? (
                    <>
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3"></span>
                      Sending...
                    </>
                  ) : 'Send Message'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-stone-950 text-stone-400 py-20 border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center mb-6">
              <span className="text-2xl font-bold text-amber-500 tracking-tighter">JD WOOD TECH</span>
            </div>
            <p className="text-sm leading-relaxed mb-8">
              Specializing in high-quality woodworking, CNC carving, and custom wood solutions for homes and commercial spaces.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-stone-900 rounded-full flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-stone-900 rounded-full flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-stone-900 rounded-full flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#home" className="hover:text-amber-500 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-amber-500 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-amber-500 transition-colors">Our Services</a></li>
              <li><a href="#contact" className="hover:text-amber-500 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Services</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#services" className="hover:text-amber-500 transition-colors">Door Designing</a></li>
              <li><a href="#services" className="hover:text-amber-500 transition-colors">CNC Wood Carving</a></li>
              <li><a href="#services" className="hover:text-amber-500 transition-colors">Custom Furniture</a></li>
              <li><a href="#services" className="hover:text-amber-500 transition-colors">Interior Wood Design</a></li>
              <li><a href="#services" className="hover:text-amber-500 transition-colors">Apartment Wood Works</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Newsletter</h4>
            <p className="text-sm mb-6">Subscribe to get latest updates on our designs and projects.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-stone-900 border border-stone-800 px-4 py-3 rounded-l-xl focus:outline-none w-full text-sm"
              />
              <button className="bg-amber-600 text-white px-4 py-3 rounded-r-xl hover:bg-amber-700 transition-all">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-stone-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs uppercase tracking-widest font-medium">
          <p>© {new Date().getFullYear()} JD Wood tech & CNC. All rights reserved.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: 'Hello! I am your JD Wood tech Assistant. How can I help you with your woodworking or CNC project today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const quickQuestions = [
    "Tell me about Teak wood",
    "What is CNC carving?",
    "How to maintain furniture?",
    "What services do you offer?"
  ];

  const handleSend = async (text?: string) => {
    const userMessage = text || input.trim();
    if (!userMessage) return;

    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    if (!text) setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMessage,
        config: {
          systemInstruction: `You are a professional woodworking and CNC expert assistant for JD Wood tech & CNC. 
          
          Your expertise includes:
          - Wood types: Teak, Rosewood, Mahogany, Oak, Walnut, etc.
          - Techniques: Joinery, sanding, polishing, finishing.
          - CNC: 2D/3D carving, precision cutting, designer doors.
          - Maintenance: Cleaning, oiling, pest protection, humidity control.
          - Services: Door Designing/Manufacturing, Wood Supply, Wood Crafts, Apartment Wood Works, Custom Furniture, CNC Carving, Name Boards, Interior Wood Design.

          Guidelines:
          - Be professional, helpful, and concise.
          - For specific project quotes or pricing, ALWAYS suggest they use the contact form on the website or call P. Nagababu at +91 9505388123.
          - If asked about JD Wood tech & CNC, mention our focus on quality materials and precision work.`,
        },
      });

      const botResponse = response.text || "I'm sorry, I couldn't process that. Please try again or contact us directly.";
      setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
    } catch (error) {
      console.error("AI Assistant Error:", error);
      setMessages(prev => [...prev, { role: 'bot', text: "Sorry, I'm having trouble connecting right now. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="bg-white rounded-3xl shadow-2xl w-80 sm:w-96 overflow-hidden border border-stone-200 mb-4 flex flex-col h-[550px]"
          >
            {/* Header */}
            <div className="bg-amber-600 p-4 text-white flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <Bot className="w-6 h-6" />
                <div>
                  <h4 className="font-bold text-sm">Wood Expert AI</h4>
                  <p className="text-[10px] opacity-80 uppercase tracking-widest">JD Wood tech & CNC</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1 rounded-lg transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-amber-600 text-white rounded-tr-none shadow-md' 
                      : 'bg-white text-stone-700 border border-stone-200 rounded-tl-none shadow-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white text-stone-400 border border-stone-200 p-3 rounded-2xl rounded-tl-none shadow-sm flex space-x-1">
                    <span className="w-1.5 h-1.5 bg-stone-300 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-stone-300 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 bg-stone-300 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="px-4 py-2 bg-stone-50 flex flex-wrap gap-2 border-t border-stone-100">
              {quickQuestions.map((q, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(q)}
                  disabled={isLoading}
                  className="text-[10px] bg-white border border-stone-200 px-2 py-1 rounded-full text-stone-600 hover:border-amber-500 hover:text-amber-600 transition-colors disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-stone-100">
              <div className="flex space-x-2">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about wood or CNC..." 
                  className="flex-1 px-4 py-2 bg-stone-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-amber-500/20 outline-none"
                />
                <button 
                  onClick={() => handleSend()}
                  disabled={isLoading}
                  className="bg-amber-600 text-white p-2 rounded-xl hover:bg-amber-700 transition-all disabled:opacity-50"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-amber-600 text-white rounded-full shadow-xl flex items-center justify-center hover:bg-amber-700 transition-all hover:scale-110 active:scale-95"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-stone-50 font-sans selection:bg-amber-500/30 selection:text-amber-900">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <Testimonials />
      <Contact />
      <Footer />
      <AIAssistant />
    </div>
  );
}
