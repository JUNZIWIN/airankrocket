import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from 'react-i18next';
import { Rocket, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LanguageSwitcher from '@/components/LanguageSwitcher';

gsap.registerPlugin(ScrollTrigger);

export default function Navigation() {
  const { t } = useTranslation();
  const navRef = useRef<HTMLElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        nav.querySelector('.nav-logo'),
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out' }
      );

      gsap.fromTo(
        nav.querySelectorAll('.nav-link'),
        { opacity: 0 },
        { opacity: 1, duration: 0.4, stagger: 0.1, delay: 0.2 }
      );

      gsap.fromTo(
        nav.querySelector('.nav-cta'),
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, delay: 0.4, ease: 'back.out(1.7)' }
      );
    }, nav);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      ctx.revert();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { label: t('nav.features'), href: '#solutions' },
    { label: t('nav.pricing'), href: '#pricing' },
    { label: t('nav.cases'), href: '#testimonials' },
    { label: t('nav.faq'), href: '#faq' },
  ];

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 custom-expo ${
        isScrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div
        className={`mx-auto transition-all duration-500 custom-expo ${
          isScrolled
            ? 'max-w-5xl px-6 py-2 glass rounded-full shadow-lg mx-4 sm:mx-auto'
            : 'max-w-7xl px-4 sm:px-6 lg:px-8'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="nav-logo flex items-center gap-2 group"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2467ec] to-[#3d8bfc] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Rocket className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg text-gray-900">AI Rank Rocket</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="nav-link text-sm text-gray-600 hover:text-[#2467ec] transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#2467ec] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* CTA & Language */}
          <div className="hidden md:flex items-center gap-3 nav-cta">
            <LanguageSwitcher />
            <Button
              onClick={() => scrollToSection('#pricing')}
              className="bg-[#2467ec] hover:bg-[#1b52c0] text-white rounded-full px-6 transition-all hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25"
            >
              {t('nav.startFree')}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-100 pt-4">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className="text-left text-gray-600 hover:text-[#2467ec] transition-colors py-2"
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-2">
                <LanguageSwitcher />
              </div>
              <Button
                onClick={() => scrollToSection('#pricing')}
                className="bg-[#2467ec] hover:bg-[#1b52c0] text-white rounded-full w-full mt-2"
              >
                {t('nav.startFree')}
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
