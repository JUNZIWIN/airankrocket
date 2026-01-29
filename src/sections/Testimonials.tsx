import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from 'react-i18next';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  { company: '云智科技', industry: 'SaaS企业', logo: '云', logoColor: '#2467ec', author: '张明', title: '市场总监', rating: 5 },
  { company: '未来教育', industry: '在线教育', logo: '未', logoColor: '#10A37F', author: '李婷', title: '品牌经理', rating: 5 },
  { company: '美居生活', industry: '家居电商', logo: '美', logoColor: '#FF6B6B', author: '王磊', title: '电商运营负责人', rating: 5 },
];

export default function Testimonials() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);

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
        section.querySelector('.testimonial-carousel'),
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: 'expo.out', scrollTrigger: { trigger: section, start: 'top 70%' } }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    dragStartX.current = 'touches' in e ? e.touches[0].clientX : e.clientX;
  };

  const handleDragEnd = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    setIsDragging(false);
    const endX = 'changedTouches' in e ? e.changedTouches[0].clientX : e.clientX;
    const diff = dragStartX.current - endX;
    if (Math.abs(diff) > 50) diff > 0 ? nextSlide() : prevSlide();
  };

  return (
    <section id="testimonials" ref={sectionRef} className="relative py-24 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-50/60 rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl -translate-y-1/2" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-header text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-[#2467ec] text-sm font-medium mb-4">{t('testimonials.badge')}</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {t('testimonials.title1')}
            <span className="text-gradient">{t('testimonials.titleHighlight')}</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">{t('testimonials.description')}</p>
        </div>

        <div className="testimonial-carousel relative" onMouseDown={handleDragStart} onMouseUp={handleDragEnd} onMouseLeave={() => setIsDragging(false)} onTouchStart={handleDragStart} onTouchEnd={handleDragEnd}>
          <div className="relative h-[500px] sm:h-[450px] flex items-center justify-center perspective-1000">
            {testimonials.map((testimonial, index) => {
              const offset = index - activeIndex;
              const isActive = index === activeIndex;
              const isPrev = offset === -1 || (activeIndex === 0 && index === testimonials.length - 1);
              const isNext = offset === 1 || (activeIndex === testimonials.length - 1 && index === 0);

              let transform = 'translateX(0) scale(0.8) rotateY(0deg)';
              let opacity = 0;
              let zIndex = 0;

              if (isActive) {
                transform = 'translateX(0) scale(1) rotateY(0deg)';
                opacity = 1;
                zIndex = 10;
              } else if (isPrev) {
                transform = 'translateX(-60%) scale(0.85) rotateY(25deg)';
                opacity = 0.6;
                zIndex = 5;
              } else if (isNext) {
                transform = 'translateX(60%) scale(0.85) rotateY(-25deg)';
                opacity = 0.6;
                zIndex = 5;
              }

              return (
                <div
                  key={index}
                  className="absolute w-full max-w-2xl transition-all duration-500 ease-out cursor-grab active:cursor-grabbing"
                  style={{ transform, opacity, zIndex, transformStyle: 'preserve-3d' }}
                >
                  <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-100">
                    <Quote className="w-10 h-10 text-blue-100 mb-4" />

                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg" style={{ backgroundColor: testimonial.logoColor }}>
                        {testimonial.logo}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{testimonial.company}</h4>
                        <p className="text-sm text-gray-500">{testimonial.industry}</p>
                      </div>
                    </div>

                    <p className="text-gray-700 text-lg leading-relaxed mb-6">{t(`testimonials.cases.${index}.quote`)}</p>

                    <div className="flex items-center gap-1 mb-6">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>

                    <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2467ec] to-[#3d8bfc] flex items-center justify-center text-white font-medium">
                        {testimonial.author.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{testimonial.author}</p>
                        <p className="text-sm text-gray-500">{testimonial.title}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <Button variant="outline" size="icon" onClick={prevSlide} className="rounded-full w-12 h-12 border-2 hover:border-[#2467ec] hover:text-[#2467ec] transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </Button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${index === activeIndex ? 'bg-[#2467ec] w-8' : 'bg-gray-300 hover:bg-gray-400'}`}
                />
              ))}
            </div>

            <Button variant="outline" size="icon" onClick={nextSlide} className="rounded-full w-12 h-12 border-2 hover:border-[#2467ec] hover:text-[#2467ec] transition-colors">
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
