import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from 'react-i18next';
import { Plus, Minus } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function FAQ() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelector('.section-header'),
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out', scrollTrigger: { trigger: section, start: 'top 80%' } }
      );

      gsap.fromTo(
        section.querySelectorAll('.faq-item'),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: section, start: 'top 70%' } }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const toggleFaq = (index: number) => setOpenIndex(openIndex === index ? null : index);

  return (
    <section id="faq" ref={sectionRef} className="relative py-24 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-50/50 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-header text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-[#2467ec] text-sm font-medium mb-4">{t('faq.badge')}</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {t('faq.title1')}
            <span className="text-gradient">{t('faq.titleHighlight')}</span>
          </h2>
          <p className="text-lg text-gray-600">{t('faq.description')}</p>
        </div>

        <div className="space-y-4">
          {[0, 1, 2, 3, 4, 5].map((index) => {
            const isOpen = openIndex === index;
            const question = t(`faq.items.${index}.question`, { defaultValue: '' });
            const answer = t(`faq.items.${index}.answer`, { defaultValue: '' });
            if (!question) return null;

            return (
              <div key={index} className="faq-item bg-white rounded-xl border border-gray-100 overflow-hidden transition-all duration-300 hover:border-blue-200 hover:shadow-md">
                <button onClick={() => toggleFaq(index)} className="w-full flex items-center justify-between p-5 sm:p-6 text-left">
                  <span className="font-semibold text-gray-900 pr-4">{question}</span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${isOpen ? 'bg-[#2467ec] text-white rotate-180' : 'bg-gray-100 text-gray-600'}`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                <div className={`overflow-hidden transition-all duration-300 custom-expo ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                    <div className="h-px bg-gray-100 mb-4" />
                    <p className="text-gray-600 leading-relaxed">{answer}</p>
                  </div>
                </div>

                <div className={`h-0.5 bg-gradient-to-r from-[#2467ec] to-[#3d8bfc] transition-all duration-500 ${isOpen ? 'w-full' : 'w-0'}`} />
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">{t('faq.contact')}</p>
          <a href="#" className="inline-flex items-center gap-2 text-[#2467ec] font-medium hover:underline">
            {t('faq.contactCta')}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
