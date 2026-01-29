import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

const platforms = [
  { name: 'Doubao', color: '#FF6B6B' },
  { name: 'DeepSeek', color: '#4ECDC4' },
  { name: 'Kimi', color: '#45B7D1' },
  { name: 'Wenxin', color: '#96CEB4' },
  { name: 'Yuanbao', color: '#FFEAA7' },
  { name: 'ChatGPT', color: '#10A37F' },
  { name: 'Gemini', color: '#4285F4' },
  { name: 'Claude', color: '#D4A574' },
  { name: 'Perplexity', color: '#1DB954' },
  { name: 'Manus', color: '#6366F1' },
];

export default function Platforms() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelector('.section-title'),
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: { trigger: section, start: 'top 80%' },
        }
      );

      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          const skewAmount = Math.min(Math.max(velocity / 300, -5), 5);
          gsap.to(track, { skewX: skewAmount, duration: 0.3, ease: 'power2.out' });
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-16 overflow-hidden">
      <div className="text-center mb-12">
        <h2 className="section-title text-2xl sm:text-3xl font-bold text-gray-900">
          {t('platforms.title').replace('10', '')}
          <span className="text-gradient">{t('platforms.highlight')}</span>
        </h2>
      </div>

      <div className="relative mask-gradient-x">
        <div ref={trackRef} className="flex animate-marquee" style={{ width: 'fit-content' }}>
          {[...platforms, ...platforms].map((platform, index) => (
            <div
              key={index}
              className="flex items-center gap-3 mx-6 px-6 py-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300 group"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm group-hover:scale-110 transition-transform"
                style={{ backgroundColor: platform.color }}
              >
                {platform.name.charAt(0)}
              </div>
              <span className="text-gray-700 font-medium whitespace-nowrap">{platform.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-32 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-32 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
    </section>
  );
}
