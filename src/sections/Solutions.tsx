import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from 'react-i18next';
import { UserCircle, Search, FileText, BarChart3, Users, Lightbulb } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const icons = [UserCircle, Search, FileText, BarChart3, Users, Lightbulb];
const colors = ['#2467ec', '#3d8bfc', '#10A37F', '#FF6B6B', '#6366F1', '#F59E0B'];

export default function Solutions() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const cards = cardsRef.current;
    if (!section || !cards) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelector('.section-header'),
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: { trigger: section, start: 'top 80%' },
        }
      );

      const cardElements = cards.querySelectorAll('.solution-card');
      cardElements.forEach((card, index) => {
        gsap.fromTo(
          card,
          { z: -500, opacity: 0, rotateY: -15 },
          {
            z: 0,
            opacity: 1,
            rotateY: 0,
            duration: 0.8,
            ease: 'expo.out',
            delay: index * 0.1,
            scrollTrigger: { trigger: section, start: 'top 70%' },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, cardIndex: number) => {
    const card = cardsRef.current?.querySelectorAll('.solution-card')[cardIndex];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    gsap.to(card, { rotateX, rotateY, duration: 0.3, ease: 'power2.out' });
  };

  const handleMouseLeave = (cardIndex: number) => {
    const card = cardsRef.current?.querySelectorAll('.solution-card')[cardIndex];
    if (!card) return;
    gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.5, ease: 'power2.out' });
  };

  return (
    <section id="solutions" ref={sectionRef} className="relative py-24 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-50/50 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-header text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-[#2467ec] text-sm font-medium mb-4">
            {t('solutions.badge')}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {t('solutions.title1')}
            <span className="text-gradient">{t('solutions.titleHighlight')}</span>
            {t('solutions.title2')}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">{t('solutions.description')}</p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8" style={{ perspective: '1000px' }}>
          {icons.map((Icon, index) => (
            <div
              key={index}
              className="solution-card group relative p-6 lg:p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer"
              style={{ transformStyle: 'preserve-3d' }}
              onMouseMove={(e) => handleMouseMove(e, index)}
              onMouseLeave={() => handleMouseLeave(index)}
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
                style={{ backgroundColor: `${colors[index]}15` }}
              >
                <Icon className="w-7 h-7 transition-colors" style={{ color: colors[index] }} />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#2467ec] transition-colors">
                {t(`solutions.items.${index}.title`)}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">{t(`solutions.items.${index}.description`)}</p>

              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(circle at 50% 0%, ${colors[index]}10, transparent 70%)` }}
              />
              <div
                className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(135deg, transparent 50%, ${colors[index]}08 50%)`, borderRadius: '0 16px 0 0' }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
