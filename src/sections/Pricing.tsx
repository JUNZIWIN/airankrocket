import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from 'react-i18next';
import { Check, Sparkles, Building2, User } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

const plans = [
  { key: 'free', icon: User, highlighted: false },
  { key: 'pro', icon: Sparkles, highlighted: true, badge: 'popular' },
  { key: 'enterprise', icon: Building2, highlighted: false },
];

export default function Pricing() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const section = sectionRef.current;
    const cards = cardsRef.current;
    if (!section || !cards) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelector('.section-header'),
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out', scrollTrigger: { trigger: section, start: 'top 80%' } }
      );

      const cardElements = cards.querySelectorAll('.pricing-card');
      cardElements.forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: index * 0.15,
            ease: 'expo.out',
            scrollTrigger: { trigger: section, start: 'top 70%' },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = cardsRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const planNames = ['free', 'pro', 'enterprise'];
  const planPrices = ['¥0', '¥299', t('pricing.custom')];

  return (
    <section id="pricing" ref={sectionRef} className="relative py-24 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-50/60 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-header text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-[#2467ec] text-sm font-medium mb-4">{t('pricing.badge')}</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {t('pricing.title1')}
            <span className="text-gradient">{t('pricing.titleHighlight')}</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">{t('pricing.description')}</p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8" onMouseMove={handleMouseMove}>
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            const planKey = planNames[index];
            return (
              <div
                key={index}
                className={`pricing-card relative rounded-2xl p-6 lg:p-8 transition-all duration-500 ${
                  plan.highlighted
                    ? 'bg-gradient-to-b from-[#2467ec] to-[#1b52c0] text-white scale-105 shadow-2xl shadow-blue-500/25 z-10'
                    : 'bg-white border border-gray-100 shadow-lg hover:shadow-xl'
                }`}
              >
                {plan.highlighted && (
                  <div
                    className="absolute inset-0 rounded-2xl opacity-30 pointer-events-none overflow-hidden"
                    style={{
                      background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255,255,255,0.15), transparent 40%)`,
                    }}
                  />
                )}

                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-yellow-400 text-yellow-900 text-sm font-semibold shadow-lg">
                      <Sparkles className="w-4 h-4" />
                      {t('pricing.popular')}
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4 ${plan.highlighted ? 'bg-white/20' : 'bg-blue-50'}`}>
                    <Icon className={`w-7 h-7 ${plan.highlighted ? 'text-white' : 'text-[#2467ec]'}`} />
                  </div>
                  <h3 className={`text-xl font-bold mb-2 ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
                    {t(`pricing.${planKey}Plan`)}
                  </h3>
                  <div className="flex items-baseline justify-center gap-1 mb-2">
                    <span className={`text-4xl font-bold ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>{planPrices[index]}</span>
                    {index < 2 && (
                      <span className={`text-sm ${plan.highlighted ? 'text-white/70' : 'text-gray-500'}`}>{t('pricing.month')}</span>
                    )}
                  </div>
                  <p className={`text-sm ${plan.highlighted ? 'text-white/80' : 'text-gray-500'}`}>{t(`pricing.plans.${planKey}.description`)}</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {[0, 1, 2, 3, 4, 5].map((featureIndex) => {
                    const feature = t(`pricing.plans.${planKey}.features.${featureIndex}`, { defaultValue: '' });
                    if (!feature) return null;
                    return (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${plan.highlighted ? 'bg-white/20' : 'bg-blue-50'}`}>
                          <Check className={`w-3 h-3 ${plan.highlighted ? 'text-white' : 'text-[#2467ec]'}`} />
                        </div>
                        <span className={`text-sm ${plan.highlighted ? 'text-white/90' : 'text-gray-600'}`}>{feature}</span>
                      </li>
                    );
                  })}
                </ul>

                <Button
                  className={`w-full rounded-full py-5 font-semibold transition-all ${
                    plan.highlighted
                      ? 'bg-white text-[#2467ec] hover:bg-gray-100 hover:scale-105'
                      : 'bg-[#2467ec] text-white hover:bg-[#1b52c0] hover:scale-105'
                  }`}
                >
                  {t(`pricing.plans.${planKey}.cta`)}
                </Button>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">{t('pricing.trustNote')}</p>
        </div>
      </div>
    </section>
  );
}
