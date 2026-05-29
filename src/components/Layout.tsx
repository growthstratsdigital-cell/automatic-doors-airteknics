import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { motion, AnimatePresence } from 'framer-motion';
import { ROUTE_PATHS } from '@/lib/index';
import { IMAGES } from '@/assets/images';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollInteractions, setScrollInteractions] = useState(0);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Count scroll interactions for WhatsApp pulse
      if (Math.abs(currentScrollY - lastScrollY.current) > 100) {
        setScrollInteractions((prev) => Math.min(prev + 1, 5));
        lastScrollY.current = currentScrollY;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Solutions', href: '#door-systems' },
    { name: 'Applications', href: '#environments' },
    { name: 'Why Us', href: '#why-airteknics' },
    { name: 'FAQ', href: '#faq' },
  ];

  const whatsappMessage = encodeURIComponent("Hi Airteknics, I’m interested in automatic doors for my commercial space.");
  const whatsappUrl = `https://wa.me/your-number-here?text=${whatsappMessage}`;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border shadow-sm" style={{ paddingTop: '28px', paddingBottom: '28px' }}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link 
            to={ROUTE_PATHS.HOME} 
            className="flex items-center"
          >
            <img 
              src={IMAGES.AIRTEKNICS_LOGO_1} 
              alt="Airteknics" 
              className="h-8 md:h-10 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-primary hover:text-accent transition-colors"
              >
                {link.name}
              </a>
            ))}
            <Button 
              asChild 
              className="font-semibold bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <a href="#contact">Get a Quote</a>
            </Button>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 text-primary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white md:hidden pt-24 px-6"
          >
            <nav className="flex flex-col space-y-6 text-center">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-xl font-semibold text-primary"
                >
                  {link.name}
                </a>
              ))}
              <Button 
                asChild 
                size="lg" 
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={() => setIsMenuOpen(false)}
              >
                <a href="#contact">Free Site Assessment</a>
              </Button>
              <div className="pt-6 border-t flex flex-col items-center space-y-4">
                <p className="text-muted-foreground text-sm">Quick Support</p>
                <a 
                  href="tel:+1234567890" 
                  className="flex items-center gap-2 text-primary font-bold text-lg"
                >
                  <Phone size={20} /> Call Now
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white py-12 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="text-xl font-bold mb-4" style={{ color: 'rgb(0, 30, 87)' }}>AIRTEKNICS</h3>
              <p className="text-gray-600 max-w-xs">
                Premium automatic door systems designed for reliability and efficiency in commercial environments.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4" style={{ color: 'rgb(0, 30, 87)' }}>Quick Links</h4>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#door-systems" className="transition-colors hover:text-orange-500" style={{ color: 'rgb(0, 30, 87)' }}>Door Systems</a></li>
                <li><a href="#why-airteknics" className="transition-colors hover:text-orange-500" style={{ color: 'rgb(0, 30, 87)' }}>Our Expertise</a></li>
                <li><a href="#faq" className="transition-colors hover:text-orange-500" style={{ color: 'rgb(0, 30, 87)' }}>Support FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4" style={{ color: 'rgb(0, 30, 87)' }}>Targeted Industries</h4>
              <ul className="space-y-2 text-gray-600">
                <li><span style={{ color: 'rgb(0, 30, 87)' }}>Hospitals & Clinics</span></li>
                <li><span style={{ color: 'rgb(0, 30, 87)' }}>Hotels & Hospitality</span></li>
                <li><span style={{ color: 'rgb(0, 30, 87)' }}>Corporate Offices</span></li>
                <li><span style={{ color: 'rgb(0, 30, 87)' }}>Retail & Shopping Centres</span></li>
                <li><span style={{ color: 'rgb(0, 30, 87)' }}>Industrial & Warehouse Facilities</span></li>
                <li><span style={{ color: 'rgb(0, 30, 87)' }}>Manufacturing Units</span></li>
                <li><span style={{ color: 'rgb(0, 30, 87)' }}>Airports & Transport Terminals</span></li>
                <li><span style={{ color: 'rgb(0, 30, 87)' }}>Commercial Buildings</span></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4" style={{ color: 'rgb(0, 30, 87)' }}>Contact Information</h4>
              <div className="space-y-2 text-gray-600">
                <div>
                  <p className="font-medium" style={{ color: 'rgb(0, 30, 87)' }}>Phone</p>
                  <p>080 4230 3723</p>
                </div>
                <div>
                  <p className="font-medium" style={{ color: 'rgb(0, 30, 87)' }}>Email</p>
                  <p>sales@airteknics.com</p>
                </div>
                <div>
                  <p className="font-medium" style={{ color: 'rgb(0, 30, 87)' }}>Address</p>
                  <p>Legacy Celino, Thanisandra</p>
                  <p>Bangalore 560 092</p>
                  <p>India</p>
                </div>
                <div>
                  <p className="font-medium" style={{ color: 'rgb(0, 30, 87)' }}>Working Hours</p>
                  <p>Mon to Sat: 9:00 AM – 6:00 PM</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-300 pt-8">
            <div className="text-center">
              <span className="text-xs font-medium" style={{ color: 'rgb(0, 30, 87)' }}>© 2026 Airteknics. All rights reserved. | Karnataka's Leading Dealer of Industrial Automatic Doors, PVC Curtains and Air Curtains</span>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Sticky Button */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-[100] bg-chart-2 text-white p-4 rounded-full shadow-2xl flex items-center justify-center min-w-[56px] min-h-[56px] group"
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: 1,
          opacity: 1,
          ...(scrollInteractions < 3 ? {
            boxShadow: [
              "0 0 0 0px rgba(37, 211, 102, 0.4)",
              "0 0 0 15px rgba(37, 211, 102, 0)"
            ]
          } : {})
        }}
        transition={{
          boxShadow: {
            duration: 1.5,
            repeat: Infinity,
            ease: "easeOut"
          },
          scale: { type: "spring", stiffness: 260, damping: 20 }
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <SiWhatsapp size={28} />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 font-medium">
          Chat with us
        </span>
      </motion.a>
    </div>
  );
}
