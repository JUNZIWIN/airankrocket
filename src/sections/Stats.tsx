import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const [displayValue, setDisplayValue] = useState(0);
  const numberRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const numberEl = numberRef.current;
    if (!numberEl) return;
    const obj = { val: 0 };

    ScrollTrigger.create({
      trigger: numberEl,
      start: 'top 85%',
      onEnter: () => {
        gsap.to(obj, {
          val: value,
          duration: 2,
          ease: 'power2.out',
          onUpdate: () => setDisplayValue(Math.round(obj.val)),
        });
      },
      once: true,
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === numberEl) st.kill();
      });
    };
  }, [value]);

  return (
    <span ref={numberRef} className="tabular-nums">
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const dividers = section.querySelectorAll('.stat-divider');
      dividers.forEach((divider) => {
        gsap.fromTo(
          divider,
          { scaleY: 0 },
          { scaleY: 1, duration: 0.8, ease: 'expo.out', scrollTrigger: { trigger: section, start: 'top 80%' } }
        );
      });

      const labels = section.querySelectorAll('.stat-label');
      labels.forEach((label, index) => {
        gsap.fromTo(
          label,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            delay: 0.8 + index * 0.1,
            ease: 'power2.out',
            scrollTrigger: { trigger: section, start: 'top 80%' },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const stats = [
    { value: 10, suffix: '+', labelKey: '0' },
    { value: 1000, suffix: '+', labelKey: '1' },
    { value: 48, suffix: '%', labelKey: '2' },
    { value: 7, suffix: '', labelKey: '3' },
  ];

  return (
    <section ref={sectionRef} className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#2467ec] to-[#1b52c0]">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="relative flex items-center justify-center">
              {index > 0 && <div className="stat-divider hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-16 bg-white/20 origin-center" />}
              <div className="text-center">
                <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-2">
                  <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="stat-label text-sm sm:text-base text-white/80 font-medium">{t(`stats.${stat.labelKey}.label`)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
