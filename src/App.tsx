import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { 
  MapPin, Phone, User, Star, ChevronLeft, ChevronRight, Menu, X, 
  Gem, Sliders, Award, Compass, ShieldCheck, HeartHandshake, ArrowUpRight, ArrowRight, Check 
} from 'lucide-react'

// --- DYNAMIC STATS COUNTER COMPONENT ---
function Counter({ target, suffix = '', duration = 2000 }: { target: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const [hasRun, setHasRun] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasRun) {
          setHasRun(true);
          let startTime: number | null = null;

          const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const rate = Math.min(progress / duration, 1);
            setCount(Math.floor(rate * target));

            if (rate < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(target);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, [target, duration, hasRun]);

  return <span ref={elementRef}>{count}{suffix}</span>;
}

export default function App() {
  // --- STATES ---
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);
  const [filterCategory, setFilterCategory] = useState('all');
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // --- SCROLL EFFECT ---
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- HERO SLIDES DATA ---
  const heroSlides = [
    {
      type: 'video',
      url: 'https://player.vimeo.com/external/554892900.sd.mp4?s=cae085e510842db1bc9171e80f531309f7a77f98&profile_id=165&oauth2_token_id=57447761',
      poster: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80',
      alt: 'Modular cabinet showroom'
    },
    {
      type: 'image',
      url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80',
      alt: 'Bungalow Living Room Decor in Kurdu'
    },
    {
      type: 'image',
      url: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1600&q=80',
      alt: 'Modular Laminate Kitchen in Madha'
    },
    {
      type: 'image',
      url: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80',
      alt: 'Teakwood Bed and Master Suite in Solapur'
    },
    {
      type: 'image',
      url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80',
      alt: 'Modern Laminate TV Console in Solapur'
    }
  ];

  // --- AUTOMATE HERO CAROUSEL ---
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const handleHeroNext = () => {
    setHeroIndex((prev) => (prev + 1) % heroSlides.length);
  };

  const handleHeroPrev = () => {
    setHeroIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  // --- PROJECT SHOWCASE DATA ---
  const projects = [
    {
      id: 1,
      category: 'rural',
      title: 'Kurdu Farmhouse Living Room',
      desc: 'Custom solid teak sofa set, oak-wrapped rafters, and fluted media console wall.',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 2,
      category: 'rural',
      title: 'Modern Wooden Master Bed',
      desc: 'Fluted teak headboard structure and built-in sliding laminate wardrobe in Madha bungalow.',
      image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 3,
      category: 'kitchen',
      title: 'L-Shaped Laminate Kitchen',
      desc: 'Waterproof marine ply structures with glossy laminate facings in Madha project.',
      image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 4,
      category: 'urban',
      title: 'Minimalist Living Room Setup',
      desc: 'Clean laminate TV backdrop console custom built for Solapur flat.',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 5,
      category: 'bedroom',
      title: 'Teak Double Bed & Wardrobes',
      desc: 'Matching bedroom laminate wardrobes and storage drawers in Solapur flat.',
      image: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=800&q=80'
    }
  ];

  const filteredProjects = filterCategory === 'all' 
    ? projects 
    : projects.filter(p => p.category === filterCategory);

  // --- TESTIMONIALS DATA ---
  const testimonials = [
    {
      name: 'Anil Deshmukh',
      role: 'Farmhouse Owner, Kurduwadi',
      text: 'Salunkhe Furniture transformed our farmhouse villa in Kurduwadi into an absolute masterpiece. The teakwood sofa sets, modular kitchen drawers, and sliding wardrobes are beautifully aligned and extremely sturdy. Excellent carpentry work!'
    },
    {
      name: 'Dattatray Shinde',
      role: 'Bungalow Owner, Mhaswad (Satara)',
      text: 'Jay and his carpentry crew built all the wooden cots, wardrobes, and TV units for our home in Mhaswad. The plywood and wood materials used are solid, and the laminate work has clean finishes with zero bubbles.'
    },
    {
      name: 'Sanjay Kulkarni',
      role: 'Home Owner, Madha',
      text: 'We got our modern modular kitchen designed and fabricated by Salunkhe Furniture. They used top-quality marine plywood and Hettich fittings. Jay is very honest, responsive, and completed everything on time.'
    },
    {
      name: 'Ranjit Patil',
      role: 'Estate Owner, Pandharpur',
      text: 'Highly professional woodworking service in Solapur district. The solid teak dining table and custom sofas they crafted for our Pandharpur villa are exceptionally beautiful and durable. They represent genuine craftsmanship.'
    },
    {
      name: 'Priya Salunkhe',
      role: 'Apartment Owner, Solapur City',
      text: 'We had our 3 BHK flat wardrobes and LED TV paneling done. Excellent modern storage optimization, smooth edges, and soft-close cabinet hinges. Very satisfied with their high-end finishes!'
    }
  ];

  // --- AUTOMATE TESTIMONIALS SLIDER ---
  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  // --- FORM SUBMIT (WhatsApp Redirect) ---
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const waText = `*NEW CONSULTATION REQUEST - SALUNKHE FURNITURE*
-----------------------------------------
*Full Name:* ${formData.name}
*Email:* ${formData.email}
*Phone:* ${formData.phone}
*Service Needed:* ${formData.service || 'Not specified'}
*Project Details:* ${formData.message || 'None'}`;

    // Jay Salunkhe phone: +91 7030725121
    const targetPhone = '917030725121';
    const waUrl = `https://api.whatsapp.com/send?phone=${targetPhone}&text=${encodeURIComponent(waText)}`;

    window.open(waUrl, '_blank');
    setFormSubmitted(true);

    setTimeout(() => {
      setIsModalOpen(false);
      setFormSubmitted(false);
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
    }, 4000);
  };

  // --- ANIMATION CONFIGS ---
  const revealVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
  };

  const scaleVariants = {
    hidden: { opacity: 0, scale: 0.96 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const } }
  };

  return (
    <>
      {/* Carpenter's Measuring Tape Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1.5 bg-brand-charcoal/10 z-[100] pointer-events-none">
        <motion.div 
          className="h-full origin-left relative"
          style={{ scaleX }}
        >
          {/* Wooden tape base */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#C8A97E] via-[#D97706] to-[#C8A97E] shadow-[inset_0_-1px_3px_rgba(0,0,0,0.2)]"></div>
          {/* Ruler centimeter marks */}
          <div className="absolute inset-0 opacity-40" style={{
            backgroundImage: 'repeating-linear-gradient(90deg, #0F172A 0px, #0F172A 1.5px, transparent 1.5px, transparent 8px), repeating-linear-gradient(90deg, #0F172A 0px, #0F172A 2.5px, transparent 2.5px, transparent 40px)',
            backgroundSize: '40px 100%'
          }}></div>
        </motion.div>
      </div>

      {/* Carpentry blueprint grid animation wrapper */}
      <div className="carpentry-grid-animation"></div>

      {/* Floating drafting vector shapes */}
      <div className="floating-draft-item left-10 top-1/4" style={{ animationDelay: '0s' }}>
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M4 18v3h16v-3M12 2v16M8 8h8M6 13h12"/></svg>
      </div>
      <div className="floating-draft-item right-12 top-2/3" style={{ animationDelay: '4s' }}>
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/></svg>
      </div>

      {/* FLOATING PREMIUM NAVBAR */}
      <header className="fixed top-0 left-0 w-full z-50 px-6 py-4 md:px-12 lg:px-16 flex justify-center">
        <nav className={`w-full max-w-[1280px] px-6 md:px-10 rounded-full border border-white/40 bg-white/70 backdrop-blur-md shadow-md flex items-center justify-between transition-all duration-500 ${isScrolled ? 'py-3' : 'py-5'}`}>
          {/* Logo SVG */}
          <a href="#" className="flex items-center gap-2 group" aria-label="Salunkhe Furniture Logo">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 60" className="h-10 w-auto">
              <g transform="translate(5, 5)">
                <path d="M5 40 L5 24 A8 8 0 0 1 21 24 L21 14 A8 8 0 0 1 37 14" fill="none" stroke="#C8A97E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="5" y1="28" x2="21" y2="28" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round"/>
                <path d="M9 28 L9 42 M17 28 L17 42" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round"/>
              </g>
              <text x="50" y="27" fontFamily="Outfit" fontSize="19" fontWeight="600" fill="#0F172A" letterSpacing="0.5">SALUNKHE</text>
              <text x="50" y="42" fontFamily="Inter" fontSize="8.5" fontWeight="500" fill="#64748B" letterSpacing="1">FURNITURE & DECOR</text>
            </svg>
          </a>

          {/* Desktop Navigation Items */}
          <ul className="hidden md:flex items-center gap-8">
            <li><a href="#" className="font-sans text-sm tracking-wide text-brand-navy/85 hover:text-brand-gold transition-colors duration-300">Home</a></li>
            <li><a href="#collections" className="font-sans text-sm tracking-wide text-brand-navy/85 hover:text-brand-gold transition-colors duration-300">Collections</a></li>
            <li><a href="#projects" className="font-sans text-sm tracking-wide text-brand-navy/85 hover:text-brand-gold transition-colors duration-300">Projects</a></li>
            <li><a href="#about" className="font-sans text-sm tracking-wide text-brand-navy/85 hover:text-brand-gold transition-colors duration-300">Pillars</a></li>
            <li><a href="#contact" className="font-sans text-sm tracking-wide text-brand-navy/85 hover:text-brand-gold transition-colors duration-300">Contact</a></li>
          </ul>

          {/* Right Side CTA */}
          <div className="hidden md:flex items-center">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="group flex items-center gap-2 bg-brand-charcoal text-brand-white hover:bg-brand-gold hover:text-brand-charcoal transition-all duration-500 py-2.5 px-6 rounded-full text-xs font-semibold tracking-wider uppercase border border-brand-charcoal/10 hover:border-brand-gold cursor-pointer"
            >
              <span>Get Quote</span>
              <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            className="md:hidden flex items-center p-2 text-brand-navy hover:text-brand-gold transition-colors duration-300 cursor-pointer" 
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-20 left-4 right-4 bg-brand-charcoal/95 border border-white/10 backdrop-blur-lg rounded-[24px] p-6 flex flex-col gap-5 shadow-2xl z-50"
            >
              <a href="#" onClick={() => setIsMobileMenuOpen(false)} className="font-sans text-base tracking-wide text-white/90 hover:text-brand-gold py-2 transition-colors">Home</a>
              <a href="#collections" onClick={() => setIsMobileMenuOpen(false)} className="font-sans text-base tracking-wide text-white/90 hover:text-brand-gold py-2 transition-colors">Collections</a>
              <a href="#projects" onClick={() => setIsMobileMenuOpen(false)} className="font-sans text-base tracking-wide text-white/90 hover:text-brand-gold py-2 transition-colors">Projects</a>
              <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="font-sans text-base tracking-wide text-white/90 hover:text-brand-gold py-2 transition-colors">Pillars</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="font-sans text-base tracking-wide text-white/90 hover:text-brand-gold py-2 transition-colors">Contact</a>
              <hr className="border-white/10 my-1" />
              <button 
                onClick={() => { setIsMobileMenuOpen(false); setIsModalOpen(true); }}
                className="flex items-center justify-center gap-2 bg-brand-gold text-brand-charcoal py-3 px-6 rounded-full text-sm font-semibold tracking-wider uppercase cursor-pointer"
              >
                <span>Get Quote</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* MAIN CONTAINER */}
      <main className="w-full flex flex-col items-center">

        {/* HERO SECTION */}
        <section className="w-full max-w-[1440px] px-6 md:px-12 lg:px-16 pt-20 md:pt-24 pb-12 flex justify-center relative">
          <div className="relative w-full h-[600px] md:h-[780px] rounded-[48px] overflow-hidden shadow-2xl border border-brand-beige/25 flex items-center p-6 md:p-16">
            
            {/* Cinematic Multi-Slide Carousel */}
            <div className="absolute inset-0 w-full h-full -z-10 bg-brand-charcoal">
              <AnimatePresence mode="wait">
                {heroSlides.map((slide, index) => {
                  if (index !== heroIndex) return null;
                  return (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1 }}
                      className="absolute inset-0 w-full h-full"
                    >
                      {slide.type === 'video' ? (
                        <video 
                          className="w-full h-full object-cover scale-100 hover:scale-105 transition-transform duration-[10000ms] ease-out" 
                          autoPlay 
                          muted 
                          loop 
                          playsInline 
                          poster={slide.poster}
                        >
                          <source src={slide.url} type="video/mp4" />
                        </video>
                      ) : (
                        <img 
                          src={slide.url} 
                          alt={slide.alt} 
                          className="w-full h-full object-cover scale-100 hover:scale-105 transition-transform duration-[10000ms] ease-out" 
                        />
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Floating Premium Card */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={scaleVariants}
              className="luxury-glass md:p-12 p-8 rounded-[36px] border border-white/60 shadow-2xl flex flex-col gap-6 max-w-[580px] text-left z-10"
            >
              <span className="font-display font-medium text-xs text-brand-gold tracking-[0.25em] uppercase">SALUNKHE FURNITURE & HOME DECOR</span>
              
              <h1 className="font-display font-light text-4xl md:text-5xl lg:text-[48px] text-brand-navy leading-[1.2] tracking-tight">
                Bespoke Furniture.<br />Crafted For Generations.
              </h1>
              
              <p className="font-sans font-light text-brand-gray text-sm md:text-base leading-relaxed max-w-[500px]">
                Fusing modern durability with solid teakwood craftsmanship. We construct modular kitchens, custom wardrobes, beds, sofas, and complete home decors for farmhouses and villas across Solapur district.
              </p>
              
              <div className="flex flex-wrap items-center gap-4 mt-2">
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="bg-brand-charcoal text-brand-white hover:bg-brand-gold hover:text-brand-charcoal transition-all duration-500 py-3.5 px-8 rounded-full text-xs font-semibold tracking-wider uppercase shadow-md hover:scale-105 cursor-pointer"
                >
                  Book Consultation
                </button>
                <a href="#projects" className="border border-brand-charcoal/20 text-brand-charcoal hover:bg-brand-charcoal hover:text-brand-white transition-all duration-500 py-3.5 px-8 rounded-full text-xs font-semibold tracking-wider uppercase hover:border-brand-charcoal">
                  Our Real Work
                </a>
              </div>

              <hr className="border-brand-charcoal/5 my-2" />

              {/* Floating Trust Indicators Pills */}
              <div className="flex flex-wrap gap-2">
                <span className="bg-brand-beige/50 text-brand-charcoal/80 text-[10px] md:text-xs font-medium px-3.5 py-1.5 rounded-full border border-brand-gold/15 flex items-center gap-1 backdrop-blur-sm shadow-sm">
                  <Check className="w-3 h-3 text-brand-gold" /> 10+ Years Experience
                </span>
                <span className="bg-brand-beige/50 text-brand-charcoal/80 text-[10px] md:text-xs font-medium px-3.5 py-1.5 rounded-full border border-brand-gold/15 flex items-center gap-1 backdrop-blur-sm shadow-sm">
                  <Check className="w-3 h-3 text-brand-gold" /> 500+ Happy Homes
                </span>
                <span className="bg-brand-beige/50 text-brand-charcoal/80 text-[10px] md:text-xs font-medium px-3.5 py-1.5 rounded-full border border-brand-gold/15 flex items-center gap-1 backdrop-blur-sm shadow-sm">
                  <Check className="w-3 h-3 text-brand-gold" /> Premium Teak & Plywood
                </span>
                <span className="bg-brand-beige/50 text-brand-charcoal/80 text-[10px] md:text-xs font-medium px-3.5 py-1.5 rounded-full border border-brand-gold/15 flex items-center gap-1 backdrop-blur-sm shadow-sm">
                  <Check className="w-3 h-3 text-brand-gold" /> 10-Year Warranty
                </span>
              </div>
            </motion.div>

            {/* Hero Slide Controls */}
            <div className="absolute bottom-8 right-8 z-20 hidden sm:flex items-center gap-3 bg-brand-charcoal/40 backdrop-blur-md border border-white/10 px-4 py-2.5 rounded-full shadow-lg">
              <button onClick={handleHeroPrev} className="text-white hover:text-brand-gold transition-colors duration-300 cursor-pointer p-1" aria-label="Previous slide">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex gap-2 items-center">
                {heroSlides.map((_, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setHeroIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === heroIndex ? 'bg-brand-gold w-4' : 'bg-white/45'}`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
              <button onClick={handleHeroNext} className="text-white hover:text-brand-gold transition-colors duration-300 cursor-pointer p-1" aria-label="Next slide">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </section>

        {/* FEATURED CATEGORIES SECTION */}
        <section id="collections" className="w-full max-w-[1440px] px-6 md:px-12 lg:px-16 py-20 flex flex-col items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={revealVariants}
            className="w-full text-center mb-16"
          >
            <span className="text-brand-gold font-display font-semibold text-xs tracking-[0.25em] uppercase">Bespoke Design Systems</span>
            <h2 className="font-display font-light text-3xl md:text-4xl text-brand-navy mt-3 tracking-tight">Curated Collections</h2>
            <p className="text-brand-gray font-light text-sm md:text-base mt-4 max-w-[600px] mx-auto leading-relaxed">Explore our signature designs, where fine carpenter engineering meets practical modern storage solutions.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
            {/* Card 1: Custom Sofas */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={revealVariants}
              className="relative group overflow-hidden rounded-[32px] luxury-card aspect-[4/3] cursor-pointer"
            >
              <img src="https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=800&q=80" alt="Teakwood & Fabric Sofas" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/80 via-transparent to-transparent flex flex-col justify-end p-6">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-[24px] translate-y-2 group-hover:translate-y-0 transition-transform duration-500 shadow-md">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-display text-lg text-white font-normal">Custom Sofas</h3>
                    <ArrowUpRight className="w-4 h-4 text-brand-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <p className="text-white/70 text-xs font-light">Custom L-shape & set configurations in premium teak & quality fabrics.</p>
                </div>
              </div>
            </motion.div>

            {/* Card 2: Solid Wood Beds */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={revealVariants}
              className="relative group overflow-hidden rounded-[32px] luxury-card aspect-[4/3] cursor-pointer"
            >
              <img src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80" alt="Wooden Beds" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/80 via-transparent to-transparent flex flex-col justify-end p-6">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-[24px] translate-y-2 group-hover:translate-y-0 transition-transform duration-500 shadow-md">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-display text-lg text-white font-normal">Bespoke Beds</h3>
                    <ArrowUpRight className="w-4 h-4 text-brand-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <p className="text-white/70 text-xs font-light">Solid wood box beds and luxury upholstered headboards.</p>
                </div>
              </div>
            </motion.div>

            {/* Card 3: Modular Kitchens */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={revealVariants}
              className="relative group overflow-hidden rounded-[32px] luxury-card aspect-[4/3] cursor-pointer"
            >
              <img src="https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=800&q=80" alt="Laminate Modular Kitchens" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/80 via-transparent to-transparent flex flex-col justify-end p-6">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-[24px] translate-y-2 group-hover:translate-y-0 transition-transform duration-500 shadow-md">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-display text-lg text-white font-normal">Modular Kitchens</h3>
                    <ArrowUpRight className="w-4 h-4 text-brand-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <p className="text-white/70 text-xs font-light">Waterproof marine plywood setups with anti-scratch laminate wraps.</p>
                </div>
              </div>
            </motion.div>

            {/* Card 4: TV Wall Cabinets */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={revealVariants}
              className="relative group overflow-hidden rounded-[32px] luxury-card aspect-[4/3] cursor-pointer"
            >
              <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80" alt="Laminate TV Units" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/80 via-transparent to-transparent flex flex-col justify-end p-6">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-[24px] translate-y-2 group-hover:translate-y-0 transition-transform duration-500 shadow-md">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-display text-lg text-white font-normal">TV Units</h3>
                    <ArrowUpRight className="w-4 h-4 text-brand-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <p className="text-white/70 text-xs font-light">Custom wood paneling, LED backlights, and modular storage consoles.</p>
                </div>
              </div>
            </motion.div>

            {/* Card 5: Laminate Wardrobes */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={revealVariants}
              className="relative group overflow-hidden rounded-[32px] luxury-card aspect-[4/3] cursor-pointer"
            >
              <img src="https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80" alt="Custom Wardrobes" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/80 via-transparent to-transparent flex flex-col justify-end p-6">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-[24px] translate-y-2 group-hover:translate-y-0 transition-transform duration-500 shadow-md">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-display text-lg text-white font-normal">Wardrobes</h3>
                    <ArrowUpRight className="w-4 h-4 text-brand-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <p className="text-white/70 text-xs font-light">Floor-to-ceiling closets, sliding doors, and modular internal shelves.</p>
                </div>
              </div>
            </motion.div>

            {/* Card 6: Wooden Dining Sets */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={revealVariants}
              className="relative group overflow-hidden rounded-[32px] luxury-card aspect-[4/3] cursor-pointer"
            >
              <img src="https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=800&q=80" alt="Dining Tables" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/80 via-transparent to-transparent flex flex-col justify-end p-6">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-[24px] translate-y-2 group-hover:translate-y-0 transition-transform duration-500 shadow-md">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-display text-lg text-white font-normal">Dining Collections</h3>
                    <ArrowUpRight className="w-4 h-4 text-brand-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <p className="text-white/70 text-xs font-light">Solid teakwood dining tables and comfortable matched chairs.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* PROJECT SHOWCASE SECTION */}
        <section id="projects" className="w-full bg-brand-white py-24 flex justify-center border-y border-brand-beige/40">
          <div className="w-full max-w-[1440px] px-6 md:px-12 lg:px-16 flex flex-col items-center">
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={revealVariants}
              className="w-full flex flex-col lg:flex-row items-center lg:items-end justify-between mb-16"
            >
              <div className="text-center lg:text-left mb-6 lg:mb-0">
                <span className="text-brand-gold font-display font-semibold text-xs tracking-[0.25em] uppercase">Local Portfolios</span>
                <h2 className="font-display font-light text-3xl md:text-4xl text-brand-navy mt-3 tracking-tight">Our Completed Work</h2>
              </div>
              
              {/* Category Tabs */}
              <div className="flex flex-wrap justify-center gap-2 border-b border-brand-charcoal/5 pb-2">
                {[
                  { id: 'all', label: 'All Projects' },
                  { id: 'rural', label: 'Rural Bungalows & Farmhouses' },
                  { id: 'urban', label: 'Solapur City Apartments' },
                  { id: 'kitchen', label: 'Kitchens' },
                  { id: 'bedroom', label: 'Bedrooms' }
                ].map((tab) => (
                  <button 
                    key={tab.id}
                    onClick={() => setFilterCategory(tab.id)}
                    className={`py-2 px-5 text-sm rounded-full border transition-all duration-300 font-medium cursor-pointer ${filterCategory === tab.id ? 'bg-brand-gold border-brand-gold text-brand-charcoal' : 'border-transparent text-brand-gray hover:text-brand-charcoal'}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Masonry Grid with Framer Motion AnimatePresence layout */}
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-6 gap-6 w-full auto-rows-[250px] md:auto-rows-[300px]"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, idx) => (
                  <motion.div 
                    layout
                    key={project.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5 }}
                    className={`project-item relative group overflow-hidden rounded-[32px] cursor-pointer shadow-sm border border-brand-beige/20 ${idx === 0 ? 'md:col-span-4 md:row-span-2' : idx === 3 || idx === 4 ? 'md:col-span-3 md:row-span-1' : 'md:col-span-2 md:row-span-1'}`}
                  >
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/90 via-brand-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-8 flex flex-col justify-end">
                      <span className="text-brand-gold text-xs tracking-widest uppercase mb-1 font-medium">{project.category === 'rural' ? 'Rural Estates' : 'Urban Flat'}</span>
                      <h3 className="text-white text-2xl font-light font-display">{project.title}</h3>
                      <p className="text-white/60 text-xs mt-2 font-light">{project.desc}</p>
                      <div className="mt-4 flex items-center gap-2 text-brand-gold text-xs font-semibold uppercase tracking-wider">
                        <span>View Details</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* PREMIUM STATISTICS SECTION */}
        <section id="stats-section" className="w-full bg-[#F5F0EA] py-20 flex justify-center border-b border-brand-beige/50">
          <div className="w-full max-w-[1200px] px-6 grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            
            <div className="flex flex-col items-center">
              <span className="font-display font-light text-5xl md:text-6xl text-brand-navy">
                <Counter target={500} suffix="+" />
              </span>
              <span className="font-sans text-xs md:text-sm text-brand-gray tracking-wider uppercase mt-3">Homes Completed</span>
            </div>

            <div className="flex flex-col items-center">
              <span className="font-display font-light text-5xl md:text-6xl text-brand-navy">
                <Counter target={10} suffix="+" />
              </span>
              <span className="font-sans text-xs md:text-sm text-brand-gray tracking-wider uppercase mt-3">Years Experience</span>
            </div>

            <div className="flex flex-col items-center">
              <span className="font-display font-light text-5xl md:text-6xl text-brand-navy">
                <Counter target={1000} suffix="+" />
              </span>
              <span className="font-sans text-xs md:text-sm text-brand-gray tracking-wider uppercase mt-3">Installations</span>
            </div>

            <div className="flex flex-col items-center">
              <span className="font-display font-light text-5xl md:text-6xl text-brand-navy">
                <Counter target={98} suffix="%" />
              </span>
              <span className="font-sans text-xs md:text-sm text-brand-gray tracking-wider uppercase mt-3">Customer Satisfaction</span>
            </div>

          </div>
        </section>

        {/* WHY CHOOSE US SECTION */}
        <section id="about" className="w-full max-w-[1440px] px-6 md:px-12 lg:px-16 py-24 flex flex-col items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={revealVariants}
            className="w-full text-center mb-16"
          >
            <span className="text-brand-gold font-display font-semibold text-xs tracking-[0.25em] uppercase">Engineering Excellence</span>
            <h2 className="font-display font-light text-3xl md:text-4xl text-brand-navy mt-3 tracking-tight">Our Core Pillars</h2>
            <p className="text-brand-gray font-light text-sm md:text-base mt-4 max-w-[600px] mx-auto leading-relaxed">We combine local teakwood, premium plywood, durable laminates, and expert joinery to build furniture that outlasts generations.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
            {/* Pillar 1: Premium Materials */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={revealVariants}
              className="luxury-card p-8 rounded-[32px] flex flex-col items-start gap-4"
            >
              <div className="p-3 bg-brand-beige/50 text-brand-gold rounded-2xl">
                <Gem className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl text-brand-navy font-normal mt-2">Premium Materials</h3>
              <p className="text-brand-gray font-light text-sm leading-relaxed">We source robust teak wood, commercial waterproof BWP marine plywood, high-gloss mica laminates, and German soft-close runner systems.</p>
            </motion.div>

            {/* Pillar 2: Custom Fabrication */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={revealVariants}
              className="luxury-card p-8 rounded-[32px] flex flex-col items-start gap-4"
            >
              <div className="p-3 bg-brand-beige/50 text-brand-gold rounded-2xl">
                <Sliders className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl text-brand-navy font-normal mt-2">Custom Fabrication</h3>
              <p className="text-brand-gray font-light text-sm leading-relaxed">No generic items. Every single wardrobe cabinet, kitchen drawer, and bed frame is modeled and cut in our workshop to fit your wall dimensions perfectly.</p>
            </motion.div>

            {/* Pillar 3: Expert Craftsmanship */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={revealVariants}
              className="luxury-card p-8 rounded-[32px] flex flex-col items-start gap-4"
            >
              <div className="p-3 bg-brand-beige/50 text-brand-gold rounded-2xl">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl text-brand-navy font-normal mt-2">Local Artisans</h3>
              <p className="text-brand-gray font-light text-sm leading-relaxed">Our in-house carpenters combine decades of traditional woodwork joinery with modern veneer pressings, ensuring zero bubbling and perfect finishes.</p>
            </motion.div>

            {/* Pillar 4: Functional Designs */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={revealVariants}
              className="luxury-card p-8 rounded-[32px] flex flex-col items-start gap-4"
            >
              <div className="p-3 bg-brand-beige/50 text-brand-gold rounded-2xl">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl text-brand-navy font-normal mt-2">Functional Decors</h3>
              <p className="text-brand-gray font-light text-sm leading-relaxed">We optimize spaces for large storage, built-in drawer dividers, hidden wardrobes, and heavy-duty kitchen baskets suited for Indian cooking.</p>
            </motion.div>

            {/* Pillar 5: Professional Installation */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={revealVariants}
              className="luxury-card p-8 rounded-[32px] flex flex-col items-start gap-4"
            >
              <div className="p-3 bg-brand-beige/50 text-brand-gold rounded-2xl">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl text-brand-navy font-normal mt-2">White-Glove Delivery</h3>
              <p className="text-brand-gray font-light text-sm leading-relaxed">Our local crew takes care of absolute leveling on uneven floors, wall drilling alignment, clean edge bandings, and dust-free handover.</p>
            </motion.div>

            {/* Pillar 6: Reliable Warranty */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={revealVariants}
              className="luxury-card p-8 rounded-[32px] flex flex-col items-start gap-4"
            >
              <div className="p-3 bg-brand-beige/50 text-brand-gold rounded-2xl">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl text-brand-navy font-normal mt-2">Teakwood Warranty</h3>
              <p className="text-brand-gray font-light text-sm leading-relaxed">We stand firmly behind our joinery. Enjoy a direct 10-year warp-proof and bubble-proof warranty on all custom laminate woodworks.</p>
            </motion.div>
          </div>
        </section>

        {/* CLIENT TESTIMONIALS SECTION */}
        <section id="services" className="w-full bg-brand-white py-24 flex justify-center border-y border-brand-beige/40 overflow-hidden">
          <div className="w-full max-w-[1200px] px-6 flex flex-col items-center">
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={revealVariants}
              className="w-full text-center mb-16"
            >
              <span className="text-brand-gold font-display font-semibold text-xs tracking-[0.25em] uppercase">Verified Experiences</span>
              <h2 className="font-display font-light text-3xl md:text-4xl text-brand-navy mt-3 tracking-tight">Client Testimonials</h2>
            </motion.div>

            {/* Testimonials Slider */}
            <div className="relative w-full max-w-[850px] min-h-[350px] flex items-center justify-center">
              
              <div className="w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  {testimonials.map((t, idx) => {
                    if (idx !== testimonialIndex) return null;
                    return (
                      <motion.div 
                        key={idx}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col items-center text-center px-4 md:px-12"
                      >
                        <div className="flex items-center gap-1 mb-6 text-brand-gold">
                          {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-brand-gold text-brand-gold" />)}
                        </div>
                        <p className="font-display font-light text-base md:text-xl text-brand-charcoal leading-relaxed italic">
                          "{t.text}"
                        </p>
                        <h4 className="font-display text-sm tracking-widest text-brand-navy uppercase mt-6 font-semibold">{t.name}</h4>
                        <p className="text-brand-gray text-xs mt-1">{t.role}</p>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

              {/* Slider Arrows */}
              <button 
                onClick={() => setTestimonialIndex((testimonialIndex - 1 + testimonials.length) % testimonials.length)}
                className="absolute left-0 top-1/2 -translate-y-1/2 p-2 rounded-full border border-brand-charcoal/10 hover:bg-brand-gold hover:text-brand-charcoal hover:border-brand-gold transition-colors duration-300 cursor-pointer hidden md:flex" 
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setTestimonialIndex((testimonialIndex + 1) % testimonials.length)}
                className="absolute right-0 top-1/2 -translate-y-1/2 p-2 rounded-full border border-brand-charcoal/10 hover:bg-brand-gold hover:text-brand-charcoal hover:border-brand-gold transition-colors duration-300 cursor-pointer hidden md:flex" 
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Dots */}
            <div className="flex gap-2.5 mt-8 justify-center">
              {testimonials.map((_, idx) => (
                <button 
                  key={idx}
                  onClick={() => setTestimonialIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === testimonialIndex ? 'bg-brand-gold w-6' : 'bg-brand-gray/30'}`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

          </div>
        </section>

        {/* BRAND LOGO MARQUEE */}
        <section className="w-full py-16 overflow-hidden bg-brand-bg flex flex-col items-center">
          <span className="text-brand-gray/60 font-sans text-[10px] tracking-[0.3em] uppercase mb-8">Hardware & Laminate Partners We Use</span>
          
          <div className="relative w-full flex items-center overflow-hidden">
            <div className="absolute left-0 w-24 h-full bg-gradient-to-r from-brand-bg to-transparent z-10 pointer-events-none"></div>
            <div className="absolute right-0 w-24 h-full bg-gradient-to-l from-brand-bg to-transparent z-10 pointer-events-none"></div>
            
            {/* Infinite Scrolling Container */}
            <div className="animate-marquee flex gap-8 whitespace-nowrap">
              {/* Set 1 */}
              {['BLUM', 'HETTICH', 'GREENPLY', 'CENTURYPLY', 'ROYAL TOUCH', 'MERINO LAMINATES', 'FEVICOL', 'BLUM', 'HETTICH', 'GREENPLY', 'CENTURYPLY', 'ROYAL TOUCH', 'MERINO LAMINATES', 'FEVICOL'].map((brand, idx) => (
                <div key={idx} className="luxury-glass px-8 py-4 rounded-2xl flex items-center justify-center font-display font-light text-lg tracking-[0.2em] text-brand-navy/60 hover:text-brand-gold transition-colors duration-300">
                  {brand}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA SECTION */}
        <section className="w-full max-w-[1440px] px-6 md:px-12 lg:px-16 pb-24 flex justify-center">
          <div className="relative w-full rounded-[48px] overflow-hidden shadow-2xl border border-brand-charcoal/10 bg-brand-charcoal py-24 px-6 md:px-16 flex flex-col items-center text-center">
            <div className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-overlay -z-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80')" }}></div>

            <span className="text-brand-gold font-display font-semibold text-xs tracking-[0.25em] uppercase">Begin Your Journey</span>
            
            <h2 className="font-display font-light text-4xl md:text-5xl lg:text-6xl text-white mt-6 tracking-tight max-w-[700px] leading-tight">
              Ready to Design Your Dream Home?
            </h2>
            
            <p className="text-white/60 font-sans font-light text-sm md:text-base mt-6 max-w-[550px] leading-relaxed">
              Let's create furniture and home decors that reflect your style, functionality, and budget. Get in touch with Jay Salunkhe today.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-brand-gold text-brand-charcoal hover:bg-white hover:text-brand-charcoal transition-all duration-500 py-4 px-8 rounded-full text-xs font-semibold tracking-wider uppercase hover:scale-105 shadow-md cursor-pointer"
              >
                Book Consultation
              </button>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="border border-white/20 text-white hover:bg-white hover:text-brand-charcoal transition-all duration-500 py-4 px-8 rounded-full text-xs font-semibold tracking-wider uppercase cursor-pointer"
              >
                Get Free Quote
              </button>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer id="contact" className="w-full bg-brand-charcoal text-white pt-20 pb-8 flex justify-center relative z-10 border-t border-white/5">
        <div className="w-full max-w-[1200px] px-6 flex flex-col gap-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
            
            {/* Column 1: Brand Info */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 60" className="h-10 w-auto">
                <g transform="translate(5, 5)">
                  <path d="M5 40 L5 24 A8 8 0 0 1 21 24 L21 14 A8 8 0 0 1 37 14" fill="none" stroke="#C8A97E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  <line x1="5" y1="28" x2="21" y2="28" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M9 28 L9 42 M17 28 L17 42" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round"/>
                </g>
                <text x="50" y="27" fontFamily="Outfit" fontSize="19" fontWeight="600" fill="#FFFFFF" letterSpacing="0.5">SALUNKHE</text>
                <text x="50" y="42" fontFamily="Inter" fontSize="8.5" fontWeight="500" fill="#A0AEC0" letterSpacing="1">FURNITURE & DECOR</text>
              </svg>
              <p className="text-white/60 font-sans font-light text-sm leading-relaxed max-w-[320px]">
                Fusing modern functionality with expert carpentry craftsmanship. Custom furniture fabrications serving Kurdu, Madha, and Solapur district.
              </p>
              {/* Google Rating Badge */}
              <div className="flex items-center gap-3 bg-white/5 border border-white/10 p-3.5 rounded-2xl max-w-[280px]">
                <div className="p-2.5 bg-brand-gold/10 text-brand-gold rounded-xl shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-0.5 text-brand-gold">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" />)}
                  </div>
                  <span className="text-xs text-white font-medium">4.8/5 Google Rating <span className="text-white/40">(180+ reviews)</span></span>
                </div>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="flex flex-col gap-4">
              <h4 className="font-display text-sm tracking-wider uppercase text-brand-gold font-medium">Quick Links</h4>
              <ul className="flex flex-col gap-3 font-sans font-light text-sm text-white/60">
                <li><a href="#" className="hover:text-brand-gold transition-colors">Home</a></li>
                <li><a href="#collections" className="hover:text-brand-gold transition-colors">Collections</a></li>
                <li><a href="#projects" className="hover:text-brand-gold transition-colors">Real Work</a></li>
                <li><a href="#about" className="hover:text-brand-gold transition-colors">Our Pillars</a></li>
              </ul>
            </div>

            {/* Column 3: Products */}
            <div className="flex flex-col gap-4">
              <h4 className="font-display text-sm tracking-wider uppercase text-brand-gold font-medium">Bespoke Products</h4>
              <ul className="flex flex-col gap-3 font-sans font-light text-sm text-white/60">
                <li><a href="#collections" className="hover:text-brand-gold transition-colors">L-Shape Sofas</a></li>
                <li><a href="#collections" className="hover:text-brand-gold transition-colors">Double Box Beds</a></li>
                <li><a href="#collections" className="hover:text-brand-gold transition-colors">Modular Kitchens</a></li>
                <li><a href="#collections" className="hover:text-brand-gold transition-colors">Laminate TV Units</a></li>
                <li><a href="#collections" className="hover:text-brand-gold transition-colors">Custom Wardrobes</a></li>
              </ul>
            </div>

            {/* Column 4: Contact */}
            <div className="flex flex-col gap-4">
              <h4 className="font-display text-sm tracking-wider uppercase text-brand-gold font-medium">Contact Details</h4>
              <ul className="flex flex-col gap-3 font-sans font-light text-sm text-white/60">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                  <span>at Post Kurdu, Tal Madha, Dist Solapur, Maharashtra - 413208</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                  <span>+91 7030725121</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <User className="w-4 h-4 text-brand-gold shrink-0" />
                  <span>Owner: Jay Salunkhe</span>
                </li>
              </ul>
            </div>

          </div>

          <hr className="border-white/10" />

          {/* Footer Bottom */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 font-sans font-light text-xs text-white/40">
            <span>&copy; 2026 Salunkhe Furniture and Home Decor. All Rights Reserved.</span>
            
            <div className="flex items-center gap-5">
              <a href="#" className="hover:text-brand-gold transition-colors text-white/60" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" className="hover:text-brand-gold transition-colors text-white/60" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="hover:text-brand-gold transition-colors text-white/60" aria-label="LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>

            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-brand-gold transition-colors">Privacy Policy</a>
              <span>&bull;</span>
              <a href="#" className="hover:text-brand-gold transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* CONSULTATION BOOKING MODAL */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 bg-brand-charcoal/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={(e) => { if (e.target === e.currentTarget) setIsModalOpen(false); }}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="modal-content relative bg-brand-white border border-brand-beige/40 w-full max-w-[550px] rounded-[36px] overflow-hidden shadow-2xl"
            >
              {/* Header */}
              <div className="p-8 pb-4 flex justify-between items-center">
                <div>
                  <span className="text-brand-gold font-display font-semibold text-[10px] tracking-[0.2em] uppercase">Custom Carpentry Solutions</span>
                  <h3 className="font-display font-light text-2xl text-brand-navy mt-1">Book Design Consultation</h3>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 rounded-full hover:bg-brand-beige/50 text-brand-charcoal transition-colors duration-300 cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <hr className="border-brand-charcoal/5 mx-8" />

              {!formSubmitted ? (
                /* Form fields */
                <div className="p-8 pt-4">
                  <p className="text-brand-gray font-light text-xs md:text-sm mb-6 leading-relaxed">
                    Provide your details below. Jay Salunkhe will contact you within 24 hours to plan your custom furniture layout.
                  </p>

                  <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
                    {/* Full Name */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="form-name" className="text-xs font-semibold uppercase tracking-wider text-brand-navy">Full Name</label>
                      <input 
                        type="text" 
                        id="form-name" 
                        required 
                        placeholder="Anil Deshmukh" 
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-brand-bg/50 border border-brand-charcoal/10 rounded-2xl py-3 px-4 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                      />
                    </div>

                    {/* Email and Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="form-email" className="text-xs font-semibold uppercase tracking-wider text-brand-navy">Email Address</label>
                        <input 
                          type="email" 
                          id="form-email" 
                          required 
                          placeholder="anil@example.com" 
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-brand-bg/50 border border-brand-charcoal/10 rounded-2xl py-3 px-4 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="form-phone" className="text-xs font-semibold uppercase tracking-wider text-brand-navy">Phone Number</label>
                        <input 
                          type="tel" 
                          id="form-phone" 
                          required 
                          placeholder="+91 70307 25121" 
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-brand-bg/50 border border-brand-charcoal/10 rounded-2xl py-3 px-4 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                        />
                      </div>
                    </div>

                    {/* Service Required */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="form-service" className="text-xs font-semibold uppercase tracking-wider text-brand-navy">Service Needed</label>
                      <select 
                        id="form-service" 
                        required 
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full bg-brand-bg/50 border border-brand-charcoal/10 rounded-2xl py-3 px-4 text-sm focus:outline-none focus:border-brand-gold transition-colors appearance-none cursor-pointer"
                      >
                        <option value="" disabled>Select service...</option>
                        <option value="Custom Sofas & Wooden Beds">Custom Sofas & Wooden Beds</option>
                        <option value="Modular Plywood Kitchens">Modular Plywood Kitchens</option>
                        <option value="Modular Wardrobes & Cabinets">Modular Wardrobes & Cabinets</option>
                        <option value="Living Room TV Units & Wall Paneling">Living Room TV Units & Wall Paneling</option>
                        <option value="Complete House Furniture Fitout">Complete House Furniture Fitout</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="form-message" className="text-xs font-semibold uppercase tracking-wider text-brand-navy">Project Details (Optional)</label>
                      <textarea 
                        id="form-message" 
                        rows={3} 
                        placeholder="Describe your rooms or sizing..." 
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-brand-bg/50 border border-brand-charcoal/10 rounded-2xl py-3 px-4 text-sm focus:outline-none focus:border-brand-gold transition-colors resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button 
                      type="submit" 
                      className="mt-4 w-full bg-brand-charcoal text-brand-white hover:bg-brand-gold hover:text-brand-charcoal transition-all duration-500 py-3.5 px-6 rounded-full text-xs font-semibold tracking-wider uppercase shadow-md cursor-pointer"
                    >
                      Submit & Send WhatsApp
                    </button>
                  </form>
                </div>
              ) : (
                /* Success View */
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-8 pb-12 flex flex-col items-center text-center gap-5"
                >
                  <div className="w-16 h-16 rounded-full bg-brand-beige/50 text-brand-gold flex items-center justify-center border border-brand-gold/20 shadow-md">
                    <Check className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-display font-light text-2xl text-brand-navy">Thank You</h4>
                    <p className="text-brand-gray font-light text-sm mt-3 leading-relaxed">
                      Your consultation details have been sent via WhatsApp successfully. Jay Salunkhe will connect with you on phone shortly to discuss your custom project.
                    </p>
                  </div>
                  <span className="text-brand-gold font-sans font-semibold text-[10px] tracking-[0.2em] uppercase mt-2">Bespoke Furniture. Crafted For Generations.</span>
                </motion.div>
              )}

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
