import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Sparkles, Zap, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

const floatingTexts = [
  { text: 'What is GEO?', x: 10, y: 20, delay: 0 },
  { text: 'How to optimize?', x: 80, y: 30, delay: 0.5 },
  { text: 'AI Recommend', x: 15, y: 70, delay: 1 },
  { text: 'Brand Exposure', x: 75, y: 65, delay: 1.5 },
  { text: 'Search Ranking', x: 85, y: 80, delay: 2 },
];

export default function Hero() {
  const { t } = useTranslation();
  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const content = contentRef.current;
    if (!hero || !content) return;

    const ctx = gsap.context(() => {
      const titleWords = content.querySelectorAll('.title-word');
      gsap.fromTo(
        titleWords,
        { rotateX: 90, y: 50, opacity: 0 },
        {
          rotateX: 0,
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          ease: 'expo.out',
          delay: 0.3,
        }
      );

      gsap.fromTo(
        content.querySelector('.subtitle'),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out', delay: 0.6 }
      );

      gsap.fromTo(
        content.querySelector('.description'),
        { filter: 'blur(10px)', opacity: 0 },
        { filter: 'blur(0px)', opacity: 1, duration: 0.8, ease: 'power2.out', delay: 0.8 }
      );

      gsap.fromTo(
        content.querySelectorAll('.hero-btn'),
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'back.out(1.7)',
          delay: 1,
        }
      );

      const particles = particlesRef.current?.querySelectorAll('.floating-text');
      particles?.forEach((particle, i) => {
        gsap.to(particle, {
          y: `+=${20 + Math.random() * 20}`,
          x: `+=${10 - Math.random() * 20}`,
          duration: 3 + Math.random() * 2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: floatingTexts[i]?.delay || 0,
        });
      });

      ScrollTrigger.create({
        trigger: hero,
        start: 'top top',
        end: '50% top',
        scrub: true,
        onUpdate: (self) => {
          const progress = self.progress;
          gsap.set(content, {
            y: -200 * progress,
            opacity: 1 - progress,
          });
        },
      });
    }, hero);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '-3s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-blue-100/50 to-transparent rounded-full blur-3xl" />
      </div>

      <div ref={particlesRef} className="absolute inset-0 pointer-events-none overflow-hidden">
        {floatingTexts.map((item, index) => (
          <div
            key={index}
            className="floating-text absolute text-xs sm:text-sm text-[#2467ec]/30 font-medium px-3 py-1.5 rounded-full bg-white/50 backdrop-blur-sm border border-blue-100"
            style={{ left: `${item.x}%`, top: `${item.y}%` }}
          >
            {item.text}
          </div>
        ))}
      </div>

      <div ref={contentRef} className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-8">
          <Sparkles className="w-4 h-4 text-[#2467ec]" />
          <span className="text-sm text-[#2467ec] font-medium">{t('hero.badge')}</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6">
          <span className="title-word inline-block" style={{ perspective: '1000px' }}>
            {t('hero.title1')}
          </span>
          <br />
          <span className="title-word inline-block text-gradient" style={{ perspective: '1000px' }}>
            {t('hero.title2')}
          </span>
        </h1>

        <p className="subtitle text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-800 mb-6">
          {t('hero.subtitle')}
        </p>

        <p className="description text-base sm:text-lg text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          {t('hero.description')}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            onClick={() => scrollToSection('#pricing')}
            className="hero-btn bg-[#2467ec] hover:bg-[#1b52c0] text-white rounded-full px-8 py-6 text-base font-semibold transition-all hover:scale-105 hover:shadow-xl hover:shadow-blue-500/25 group"
          >
            {t('hero.ctaPrimary')}
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection('#solutions')}
            className="hero-btn rounded-full px-8 py-6 text-base font-semibold border-2 border-gray-200 hover:border-[#2467ec] hover:text-[#2467ec] transition-all"
          >
            {t('hero.ctaSecondary')}
          </Button>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-gray-500">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-[#2467ec]" />
            <span className="text-sm">{t('hero.trust1')}</span>
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#2467ec]" />
            <span className="text-sm">{t('hero.trust2')}</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#2467ec]" />
            <span className="text-sm">{t('hero.trust3')}</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
