import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'motion/react';
import { 
  Coffee, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Star, 
  Menu as MenuIcon, 
  X, 
  ChevronRight, 
  Instagram, 
  Facebook, 
  Twitter, 
  Youtube,
  MessageCircle
} from 'lucide-react';

// --- Types ---

interface MenuItem {
  id: string;
  name: string;
  desc: string;
  image: string;
  price: number;
  rating?: number;
  reviews?: number;
  category: 'coffee' | 'tea' | 'breakfast' | 'main' | 'dessert';
  featured?: boolean;
}

interface Testimonial {
  id: string;
  name: string;
  city: string;
  text: string;
  rating: number;
}

// --- Data ---

const MENU_ITEMS: MenuItem[] = [
  // Coffee
  { id: 'c1', name: 'Signature Espresso', desc: 'Bold & unapologetic', image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=1200&q=80', price: 130, rating: 4.9, reviews: 2100, category: 'coffee', featured: true },
  { id: 'c2', name: 'Rose Latte', desc: 'Floral, creamy, iconic', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80', price: 220, rating: 4.8, reviews: 1800, category: 'coffee', featured: true },
  { id: 'c3', name: 'Cold Brew', desc: '18hrs steeped perfection', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1200&q=80', price: 190, rating: 4.9, reviews: 1500, category: 'coffee' },
  { id: 'c4', name: 'Caramel Macchiato', desc: 'Sweet meets intense', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=1200&q=80', price: 210, rating: 4.7, reviews: 1300, category: 'coffee' },
  { id: 'c5', name: 'Matcha Latte', desc: 'Earthy calm in a cup', image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=1200&q=80', price: 170, rating: 4.6, reviews: 980, category: 'coffee' },
  { id: 'c6', name: 'Hazelnut Latte', desc: 'Nutty velvety warmth', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80', price: 200, rating: 4.8, reviews: 1100, category: 'coffee' },
  { id: 'c7', name: 'Mocha Supreme', desc: 'Chocolate espresso bliss', image: 'https://images.unsplash.com/photo-1522992319-0365e5f11656?auto=format&fit=crop&w=1200&q=80', price: 215, rating: 4.7, reviews: 1600, category: 'coffee' },
  { id: 'c8', name: 'Cappuccino', desc: 'Classic Italian soul', image: 'https://images.unsplash.com/photo-1494314671902-399b18174975?auto=format&fit=crop&w=1200&q=80', price: 160, rating: 4.7, reviews: 1200, category: 'coffee' },
  
  // Tea
  { id: 't1', name: 'Kashmiri Chai', desc: 'Pink, royal, legendary', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=1200&q=80', price: 150, rating: 4.9, reviews: 2400, category: 'tea', featured: true },
  { id: 't2', name: 'Masala Chai', desc: "Pune's soul", image: 'https://images.unsplash.com/photo-1597318038435-7b8f2f50fdf9?auto=format&fit=crop&w=1200&q=80', price: 90, category: 'tea' },
  { id: 't3', name: 'Saffron Milk Tea', desc: 'Golden indulgence', image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=1200&q=80', price: 180, category: 'tea' },

  // Breakfast
  { id: 'b1', name: 'Butter Croissant', desc: 'Flaky Parisian gold', image: 'https://images.unsplash.com/photo-1555507036-ab794f5750c9?auto=format&fit=crop&w=1200&q=80', price: 130, category: 'breakfast' },
  { id: 'b2', name: 'Avocado Toast', desc: 'Fresh & vibrant', image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=80', price: 240, category: 'breakfast' },
  { id: 'b3', name: 'Banana Pancakes', desc: 'Fluffy cloud stacks', image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1200&q=80', price: 220, category: 'breakfast' },
  { id: 'b4', name: 'Eggs Benedict', desc: 'Brunch royalty', image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1200&q=80', price: 280, category: 'breakfast' },

  // Mains
  { id: 'm1', name: 'Chicken Pesto Pasta', desc: 'Herb-rich Italian', image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=1200&q=80', price: 320, category: 'main' },
  { id: 'm2', name: 'Mushroom Risotto', desc: 'Creamy earthy bliss', image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=1200&q=80', price: 300, category: 'main' },
  { id: 'm3', name: 'Grilled Paneer Wrap', desc: 'Smoky & spiced', image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=1200&q=80', price: 270, category: 'main' },
  { id: 'm4', name: 'Veg Club Sandwich', desc: 'Stacked with love', image: 'https://images.unsplash.com/photo-1550317138-10000687a72b?auto=format&fit=crop&w=1200&q=80', price: 250, category: 'main' },

  // Desserts
  { id: 'd1', name: 'Chocolate Lava Cake', desc: 'Warm molten heart', image: 'https://images.unsplash.com/photo-1617305855058-336d24456869?auto=format&fit=crop&w=1200&q=80', price: 270, category: 'dessert' },
  { id: 'd2', name: 'Tiramisu', desc: 'Italy on a plate', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=1200&q=80', price: 260, category: 'dessert' },
  { id: 'd3', name: 'Rose Panna Cotta', desc: 'Floral silk dessert', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1200&q=80', price: 240, category: 'dessert' },
  { id: 'd4', name: 'Cheesecake Slice', desc: 'NY meets Pune', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=1200&q=80', price: 230, category: 'dessert' },
];

const TESTIMONIALS: Testimonial[] = [
  { id: 'tm1', name: 'Aarav M.', city: 'Pune', rating: 5, text: "The Cold Brew here ruined every other café for me. I genuinely cannot go anywhere else now." },
  { id: 'tm2', name: 'Priya S.', city: 'Mumbai', rating: 5, text: "Flew down from Mumbai just for the Rose Latte. Worth every kilometer." },
  { id: 'tm3', name: 'Rohan K.', city: 'Pune', rating: 4, text: "Best Masala Chai in Pune. The ambience at night is absolutely unmatched." },
  { id: 'tm4', name: 'Sneha T.', city: 'Nashik', rating: 5, text: "Staff remembered my name on my second visit. That kind of warmth is rare." },
  { id: 'tm5', name: 'Dev P.', city: 'Bangalore', rating: 5, text: "The Chocolate Lava Cake is not food — it's an experience. Come hungry." },
  { id: 'tm6', name: 'Meera R.', city: 'Pune', rating: 5, text: "I've had my last 4 birthday dinners here. It never disappoints." },
];

// --- Components ---

const AnimatedCounter = ({ value, label }: { value: string; label: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const numericValue = parseInt(value.replace(/\D/g, ''));
  const suffix = value.replace(/[0-9]/g, '');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let start = 0;
          const end = numericValue;
          const duration = 2000;
          const increment = end / (duration / 16);
          
          const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
          
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [numericValue]);

  return (
    <div ref={ref} className="text-center group cursor-default">
      <div className="font-bebas text-5xl md:text-6xl text-white mb-2 group-hover:text-cafe-red transition-colors duration-300">
        {count}{suffix}
      </div>
      <div className="font-inter text-sm text-cafe-red uppercase tracking-widest opacity-80">
        {label}
      </div>
    </div>
  );
};

const SectionHeader = ({ label, title, subtitle }: { label: string; title: string; subtitle: string }) => (
  <div className="text-center mb-16 space-y-4">
    <motion.span 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="font-dancing text-3xl text-cafe-red block"
    >
      {label}
    </motion.span>
    <motion.h2 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className="font-bebas text-6xl md:text-7xl text-white tracking-wide"
    >
      {title}
    </motion.h2>
    <motion.p 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2 }}
      className="font-inter text-cafe-muted max-w-lg mx-auto"
    >
      {subtitle}
    </motion.p>
  </div>
);

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'all' | 'coffee' | 'tea' | 'breakfast' | 'main' | 'dessert'>('all');
  const [reservation, setReservation] = useState({
    name: '',
    phone: '',
    date: new Date().toISOString().split('T')[0],
    time: '19:00',
    guests: 2,
    seating: 'Indoor',
    requests: ''
  });

  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    
    // Active section observer
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('section[id]').forEach(section => {
      observer.observe(section);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reservation.name || !reservation.phone) {
      alert("Please fill in your name and phone number.");
      return;
    }

    const message = `Hello! I'd like to reserve a table.%0A%0AName: ${reservation.name}%0APhone: ${reservation.phone}%0ADate: ${reservation.date}%0ATime: ${reservation.time}%0AGuests: ${reservation.guests}%0ASeating: ${reservation.seating}%0ASpecial Requests: ${reservation.requests}`;
    
    window.open(`https://wa.me/918149875149?text=${message}`, '_blank');
    
    // Show toast (simulated)
    const toast = document.createElement('div');
    toast.className = 'fixed top-24 right-4 bg-green-600 text-white px-6 py-4 rounded-xl shadow-2xl z-50 flex items-center gap-3 animate-in fade-in slide-in-from-right duration-300';
    toast.innerHTML = '<span>Redirecting to WhatsApp... 🎉</span>';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  };

  const filteredItems = activeCategory === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'coffee', label: 'Coffee' },
    { id: 'tea', label: 'Teas' },
    { id: 'breakfast', label: 'Breakfast' },
    { id: 'main', label: 'Mains' },
    { id: 'dessert', label: 'Desserts' },
  ];

  const floatingWhatsappMessage = encodeURIComponent(
    "Hi Red Velvet Cafe, I would like to know more about your menu and table availability."
  );

  return (
    <div className="min-h-screen bg-cafe-bg text-cafe-offwhite overflow-x-hidden selection:bg-cafe-red selection:text-white">
      
      {/* Ambient Orbs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-cafe-red/10 rounded-full blur-[100px] animate-float-orb" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-cafe-red-deep/10 rounded-full blur-[120px] animate-float-orb" style={{ animationDelay: '-5s' }} />
        <div className="absolute top-[40%] left-[60%] w-[30vw] h-[30vw] bg-cafe-gold/5 rounded-full blur-[80px] animate-float-orb" style={{ animationDelay: '-10s' }} />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-cafe-bg/90 backdrop-blur-xl border-b border-cafe-red/20 py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <motion.a 
            href="#" 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 group"
          >
            <Coffee className="text-cafe-red w-8 h-8 group-hover:rotate-12 transition-transform" />
            <span className="font-bebas text-3xl tracking-wider text-white">RED VELVET</span>
          </motion.a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {['Home', 'Menu', 'Reserve', 'Contact'].map((item, i) => {
              const isActive = activeSection === item.toLowerCase();
              return (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + (i * 0.1) }}
                  className={`font-inter text-sm uppercase tracking-widest hover:text-cafe-red relative group py-2 ${isActive ? 'text-cafe-red' : 'text-white'}`}
                >
                  {item}
                  <span className={`absolute bottom-0 left-0 h-[2px] bg-cafe-red transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                </motion.a>
              );
            })}
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-cafe-bg/95 backdrop-blur-xl z-40 flex items-center justify-center"
          >
            <div className="flex flex-col gap-8 text-center">
              {['Home', 'Menu', 'Reserve', 'Contact'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-bebas text-5xl text-white hover:text-cafe-red transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex flex-col justify-center pt-20 overflow-hidden">
        <motion.div style={{ y: heroY }} className="container mx-auto px-6 text-center z-10">
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="font-dancing text-3xl md:text-4xl text-cafe-red block mb-4"
          >
            Pune's Most Loved Café
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="font-bebas text-[15vw] md:text-[8rem] leading-[0.85] text-white mb-6 text-shadow-lg"
          >
            LIFE IS TOO SHORT<br />FOR BAD COFFEE
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="font-inter text-cafe-muted text-lg md:text-xl max-w-2xl mx-auto mb-10"
          >
            Crafted blends, cozy corners, and flavors that stay with you
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="flex flex-col md:flex-row gap-4 justify-center"
          >
            <a href="#reserve" className="bg-gradient-to-r from-cafe-red to-cafe-red-deep text-white px-8 py-4 rounded-full font-bold tracking-wide hover:shadow-[0_0_20px_rgba(230,57,70,0.4)] transition-all transform hover:scale-105 flex items-center justify-center gap-2">
              Reserve Your Seat <ChevronRight size={18} />
            </a>
            <a href="#menu" className="border border-white/20 text-white px-8 py-4 rounded-full font-bold tracking-wide hover:bg-white hover:text-cafe-bg transition-all transform hover:scale-105">
              Explore Menu
            </a>
          </motion.div>
        </motion.div>

        {/* Infinite Carousel */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-12 w-full overflow-hidden z-20"
        >
          <div className="flex w-[200%] animate-scroll-x hover:pause-on-hover">
            {[...MENU_ITEMS.filter(i => i.category === 'coffee' || i.category === 'tea').slice(0, 8), ...MENU_ITEMS.filter(i => i.category === 'coffee' || i.category === 'tea').slice(0, 8)].map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="w-[300px] flex-shrink-0 mx-4 bg-cafe-card/80 backdrop-blur-sm border border-white/5 p-4 rounded-2xl hover:scale-105 transition-transform duration-300 group cursor-pointer">
                <div className="flex justify-between items-start mb-3">
                  <div className="w-12 h-12 rounded-full bg-cafe-red/10 flex items-center justify-center text-2xl">
                    {item.category === 'coffee' ? '☕' : '🫖'}
                  </div>
                  {item.featured && (
                    <span className="bg-cafe-red text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                      #1 Pick
                    </span>
                  )}
                </div>
                <h3 className="font-playfair text-white text-xl font-bold mb-1">{item.name}</h3>
                <p className="text-cafe-muted text-xs mb-3">{item.desc}</p>
                <div className="flex justify-between items-center border-t border-white/10 pt-3">
                  <div className="flex items-center gap-1 text-cafe-gold text-xs">
                    <Star size={12} fill="currentColor" />
                    <span>{item.rating}</span>
                    <span className="text-cafe-muted">({item.reviews})</span>
                  </div>
                  <span className="text-cafe-gold font-bold font-mono">₹{item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-cafe-alt to-cafe-bg border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-cafe-red/20">
            <AnimatedCounter value="25+" label="Years of Craft" />
            <AnimatedCounter value="48" label="Menu Items" />
            <AnimatedCounter value="1M+" label="Cups Served" />
            <AnimatedCounter value="50K+" label="Happy Guests" />
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-32 relative">
        <div className="container mx-auto px-6">
          <SectionHeader label="What We Serve" title="OUR CRAFTED MENU" subtitle="Every item made fresh, every flavor intentional" />

          {/* Filter Tabs */}
          <div className="flex overflow-x-auto gap-4 justify-start md:justify-center mb-12 pb-4 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`px-8 py-3 rounded-full font-inter text-sm font-bold tracking-widest uppercase whitespace-nowrap transition-all duration-300 ${
                  activeCategory === cat.id 
                    ? 'bg-cafe-red text-white shadow-[0_0_15px_rgba(230,57,70,0.4)]' 
                    : 'border border-white/10 text-cafe-muted hover:border-cafe-red hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            <AnimatePresence>
              {filteredItems.map((item) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  key={item.id}
                  className="group bg-cafe-card rounded-2xl overflow-hidden border border-white/5 hover:border-cafe-red/50 transition-all duration-300 hover:-translate-y-2"
                >
                  {/* Menu Image */}
                  <div className="h-48 w-full relative overflow-hidden bg-cafe-alt">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    {item.featured && (
                      <div className="absolute top-4 right-4 bg-cafe-red text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                        MUST TRY
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <h3 className="font-playfair text-xl text-white font-bold mb-2">{item.name}</h3>
                    <p className="text-cafe-muted text-sm mb-6 h-10">{item.desc}</p>
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-cafe-gold text-lg font-bold">₹{item.price}</span>
                      <button className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-cafe-bg transition-colors">
                        +
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Reservation Section */}
      <section id="reserve" className="py-32 bg-cafe-alt relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <SectionHeader label="Book Ahead" title="RESERVE YOUR SEAT" subtitle="Fill in your details and we'll confirm your table on WhatsApp instantly" />

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Decorative Panel */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-cafe-card p-12 rounded-3xl border border-white/5 relative overflow-hidden h-full min-h-[500px] flex flex-col justify-center"
            >
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-cafe-red/10 rounded-full blur-[80px]"></div>
              
              <Coffee className="w-24 h-24 text-cafe-red mb-8" strokeWidth={1} />
              <blockquote className="font-playfair text-4xl md:text-5xl text-white leading-tight italic mb-8">
                "Your perfect corner is waiting."
              </blockquote>
              <div className="flex items-center gap-4 text-cafe-muted">
                <div className="w-12 h-[1px] bg-cafe-red"></div>
                <span className="font-inter uppercase tracking-widest text-sm">Table for two?</span>
              </div>
            </motion.div>

            {/* Form */}
            <motion.form 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              onSubmit={handleReservationSubmit}
              className="space-y-6"
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-cafe-muted">Full Name</label>
                  <input 
                    type="text" 
                    value={reservation.name}
                    onChange={(e) => setReservation({...reservation, name: e.target.value})}
                    className="w-full bg-cafe-bg border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cafe-red focus:outline-none focus:ring-1 focus:ring-cafe-red transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-cafe-muted">Phone</label>
                  <input 
                    type="tel" 
                    value={reservation.phone}
                    onChange={(e) => setReservation({...reservation, phone: e.target.value})}
                    className="w-full bg-cafe-bg border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cafe-red focus:outline-none focus:ring-1 focus:ring-cafe-red transition-all"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-cafe-muted">Date</label>
                  <input 
                    type="date" 
                    min={new Date().toISOString().split('T')[0]}
                    value={reservation.date}
                    onChange={(e) => setReservation({...reservation, date: e.target.value})}
                    className="w-full bg-cafe-bg border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cafe-red focus:outline-none focus:ring-1 focus:ring-cafe-red transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-cafe-muted">Time</label>
                  <select 
                    value={reservation.time}
                    onChange={(e) => setReservation({...reservation, time: e.target.value})}
                    className="w-full bg-cafe-bg border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cafe-red focus:outline-none focus:ring-1 focus:ring-cafe-red transition-all appearance-none"
                  >
                    {['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00'].map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-cafe-muted">Guests</label>
                <div className="flex items-center gap-4 bg-cafe-bg border border-white/10 rounded-xl px-4 py-2 w-fit">
                  <button type="button" onClick={() => setReservation(prev => ({...prev, guests: Math.max(1, prev.guests - 1)}))} className="text-xl text-white hover:text-cafe-red">-</button>
                  <span className="text-white font-mono w-8 text-center">{reservation.guests}</span>
                  <button type="button" onClick={() => setReservation(prev => ({...prev, guests: Math.min(10, prev.guests + 1)}))} className="text-xl text-white hover:text-cafe-red">+</button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-cafe-muted">Seating Preference</label>
                <div className="flex flex-wrap gap-3">
                  {['Indoor', 'Outdoor', 'Bar Counter', 'No Preference'].map(opt => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setReservation({...reservation, seating: opt})}
                      className={`px-4 py-2 rounded-full text-sm transition-all ${
                        reservation.seating === opt 
                          ? 'bg-white text-cafe-bg font-bold' 
                          : 'bg-cafe-bg border border-white/10 text-cafe-muted hover:border-white'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-cafe-muted">Special Requests</label>
                <textarea 
                  rows={3}
                  value={reservation.requests}
                  onChange={(e) => setReservation({...reservation, requests: e.target.value})}
                  className="w-full bg-cafe-bg border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cafe-red focus:outline-none focus:ring-1 focus:ring-cafe-red transition-all"
                  placeholder="Birthday, anniversary, allergies..."
                />
              </div>

              <button type="submit" className="w-full bg-gradient-to-r from-cafe-red to-cafe-red-deep text-white font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-cafe-red/20 transition-all transform hover:scale-[1.02] active:scale-[0.98]">
                Confirm on WhatsApp ✓
              </button>
            </motion.form>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 overflow-hidden">
        <div className="container mx-auto px-6 mb-16">
          <h2 className="font-bebas text-6xl text-white text-center">WHAT THEY SAY</h2>
        </div>
        
        <div className="flex w-[200%] animate-scroll-x hover:pause-on-hover" style={{ animationDuration: '60s' }}>
          {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
            <div key={`${t.id}-${i}`} className="w-[400px] flex-shrink-0 mx-6 bg-cafe-card p-8 rounded-2xl border border-white/5 relative">
              <span className="font-playfair text-6xl text-cafe-red absolute top-4 left-6 opacity-50">"</span>
              <p className="font-playfair italic text-white text-lg mb-6 relative z-10 pt-8">
                {t.text}
              </p>
              <div className="flex justify-between items-end">
                <div>
                  <h4 className="font-bold text-white">{t.name}</h4>
                  <span className="text-cafe-muted text-sm">{t.city}</span>
                </div>
                <div className="flex gap-1 text-cafe-gold">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-cafe-alt border-t border-cafe-red/20 pt-20 pb-10">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 mb-16">
            {/* Brand */}
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Coffee className="text-cafe-red w-8 h-8" />
                <span className="font-bebas text-3xl tracking-wider text-white">RED VELVET</span>
              </div>
              <p className="text-cafe-muted max-w-xs">
                Crafting moments of joy, one cup at a time. Experience the finest blends in the heart of Pune.
              </p>
              <div className="flex gap-4">
                {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-full border border-cafe-red/50 flex items-center justify-center text-cafe-red hover:bg-cafe-red hover:text-white transition-all">
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div className="space-y-6">
              <h3 className="font-bebas text-2xl text-white">Contact Us</h3>
              <ul className="space-y-4 text-cafe-muted">
                <li className="flex items-start gap-3">
                  <MapPin className="text-cafe-red shrink-0 mt-1" size={18} />
                  <span>Lane 7, FC Road, Shivajinagar,<br />Pune 411004</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="text-cafe-red shrink-0" size={18} />
                  <a href="tel:+918149875149" className="hover:text-white transition-colors">+91 81498 75149</a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="text-cafe-red shrink-0" size={18} />
                  <a href="mailto:rutujasonwane2004@gmail.com" className="hover:text-white transition-colors">rutujasonwane2004@gmail.com</a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="text-cafe-red shrink-0 mt-1" size={18} />
                  <div>
                    <p>Mon–Fri: 7AM–10:30PM</p>
                    <p>Sat–Sun: 8AM–11:30PM</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Map */}
            <div className="space-y-6">
              <h3 className="font-bebas text-2xl text-white">Find Us</h3>
              <div className="rounded-xl overflow-hidden border border-cafe-red/30 shadow-[0_0_20px_rgba(230,57,70,0.1)] h-[250px]">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.408092853718!2d77.5511344!3d13.009664299999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3ded0b360e07%3A0x7a7fb24a41a6b2b3!2sISKCON%20Bangalore!5e0!3m2!1sen!2sin!4v1772106714653!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, filter: 'grayscale(100%) contrast(1.2) invert(90%) hue-rotate(180deg)' }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-cafe-muted">
            <p>© 2024 Red Velvet Café · Made with ☕ and ❤️ in Pune, India</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
        <motion.a
          initial={{ x: 100 }}
          animate={{ x: 0 }}
          transition={{ delay: 2 }}
          href={`https://wa.me/918149875149?text=${floatingWhatsappMessage}`}
          target="_blank"
          className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform group relative"
        >
          <MessageCircle className="text-white" />
          <span className="absolute right-full mr-4 bg-white text-black text-xs font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            Chat with us
          </span>
        </motion.a>
        <motion.a
          initial={{ x: 100 }}
          animate={{ x: 0 }}
          transition={{ delay: 2.1 }}
          href="tel:+918149875149"
          className="w-14 h-14 bg-gradient-to-r from-cafe-red to-cafe-red-deep rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform group relative"
        >
          <Phone className="text-white" />
          <span className="absolute right-full mr-4 bg-white text-black text-xs font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            Call now
          </span>
        </motion.a>
      </div>
    </div>
  );
}

